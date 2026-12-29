import React, { memo, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import type { BoardColumn, GroupBy } from "../contract";
import {
  AssigneePicker,
  change,
  Dot,
  LabelsPicker,
  PriorityPicker,
  ProjectPicker,
  StatusPicker,
} from "../issue/pickers";
import { useSelect } from "../runtime";
import { EmptyState, formatDate, IconButton, LabelChip, useDirectory } from "../ui/primitives";
import { href } from "../ui/route";
import { useShortcut } from "../ui/shortcuts";
import { GroupIcon } from "./GroupIcon";
import { BlockedIcon, PlusIcon, SubIssueIcon, TagIcon } from "./icons";
import type { LayoutProps } from "./IssuesView";
import { dueClass } from "./List";
import { GROUPS, groupChanges, viewKey } from "./logic";

/** With the gap, as in list.css. */
const COLUMN = 300;
const CARDS = 50;
/** An issue has one of each of these, so moving it to another column has one meaning. */
const MOVABLE: GroupBy[] = ["status", "priority", "assignee", "project"];

type Directory = ReturnType<typeof useDirectory>;

interface CardActions {
  focus(id: number): void;
  toggle(id: number): void;
  drag(id: number, column: string): void;
  dragEnd(): void;
}

const Card = memo(function Card(
  props: {
    id: number;
    column: string;
    active: boolean;
    selected: boolean;
    movable: boolean;
    directory: Directory;
  } & CardActions
) {
  const { id, column, active, selected, movable, directory, focus, toggle, drag, dragEnd } = props;
  const issue = useSelect("issueRow", id);
  const ids = useMemo(() => [id], [id]);
  if (!issue) return <li className="list-card list-card-empty" />;
  const project = issue.project === null ? undefined : directory.projects[issue.project];
  return (
    <li
      className={selected ? "list-card list-card-selected" : "list-card"}
      data-issue={id}
      data-active={active}
      draggable={movable}
      onDragStart={(event) => {
        event.dataTransfer.effectAllowed = "move";
        event.dataTransfer.setData("text/plain", `${issue.key} ${issue.title}`);
        drag(id, column);
      }}
      onDragEnd={dragEnd}
      onFocus={() => focus(id)}
    >
      <div className="list-card-top">
        <input
          type="checkbox"
          aria-label={`Select ${issue.key}`}
          checked={selected}
          onChange={() => toggle(id)}
        />
        <span className="list-key">{issue.key}</span>
        {issue.blocked && (
          <span className="list-mark list-late" title="Blocked">
            <BlockedIcon />
            <span className="list-hidden">Blocked</span>
          </span>
        )}
        <span className="list-space" />
        <span data-picker="assignee">
          <AssigneePicker compact ids={ids} value={issue.assignee} />
        </span>
      </div>
      <a className="list-card-title" draggable={false} href={href({ page: "issue", id })}>
        {issue.title}
      </a>
      <div className="list-card-fields">
        <span data-picker="status">
          <StatusPicker compact ids={ids} value={issue.status} />
        </span>
        <span data-picker="priority">
          <PriorityPicker compact ids={ids} value={issue.priority} />
        </span>
        <ProjectPicker ids={ids} value={issue.project}>
          <span className="list-hidden">Project: </span>
          <Dot color={project?.color ?? "var(--border)"} />
          <span className={project ? "list-card-project" : "list-card-project list-muted"}>{project?.name ?? "No project"}</span>
        </ProjectPicker>
        <span data-picker="labels">
          <LabelsPicker ids={ids} value={issue.labels}>
            <span className="list-hidden">Labels: </span>
            {!issue.labels.length && <TagIcon />}
            {issue.labels.map(
              (label) =>
                directory.labels[label] && <LabelChip key={label} label={directory.labels[label]!} />
            )}
          </LabelsPicker>
        </span>
        {issue.subIssues && (
          <span className="list-mark" title="Sub-issues done">
            <SubIssueIcon />
            {issue.subIssues.done}/{issue.subIssues.total}
            <span className="list-hidden"> sub-issues done</span>
          </span>
        )}
        {issue.dueDate !== null && (
          <span className={dueClass(issue.dueDate, issue.status)} title="Due date">
            {formatDate(issue.dueDate)}
          </span>
        )}
      </div>
    </li>
  );
});

export function Board({ view, selected, onSelect, onCreate }: LayoutProps) {
  const { groupBy } = view;
  const key = viewKey(view);
  const directory = useDirectory();
  const ready = useSelect("status")?.phase === "ready";
  const scroller = useRef<HTMLDivElement>(null);

  // The selector has one limit for all columns, so each column cuts off its own part.
  const [limits, setLimits] = useState<Record<string, number>>({});
  const limitOf = (column: string) => limits[column] ?? CARDS;
  const perColumn = Math.max(CARDS, ...Object.values(limits));
  const columns: BoardColumn[] | undefined = useSelect("board", view, perColumn);

  // There can be a thousand assignees, so only the columns on screen exist.
  const [first, setFirst] = useState(0);
  const [visible, setVisible] = useState(() => Math.ceil(window.innerWidth / COLUMN) + 2);
  useLayoutEffect(() => {
    const element = scroller.current!;
    const observer = new ResizeObserver(() =>
      setVisible(Math.ceil(element.clientWidth / COLUMN) + 2)
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const [active, setActive] = useState<number | null>(null);
  const shownKey = useRef(key);
  useEffect(() => {
    if (shownKey.current === key) return;
    shownKey.current = key;
    setLimits({});
    setActive(null);
    scroller.current!.scrollTo(0, 0);
  }, [key]);

  const movable = MOVABLE.includes(groupBy);
  const [dragged, setDragged] = useState<{ ids: number[]; from: string } | null>(null);
  const [target, setTarget] = useState<string | null>(null);

  const toggle = (id: number) => {
    const next = new Set(selected);
    if (!next.delete(id)) next.add(id);
    onSelect(next);
  };
  const drag = (id: number, from: string) =>
    setDragged({ ids: selected.has(id) ? [...selected] : [id], from });
  const dragEnd = () => {
    setDragged(null);
    setTarget(null);
  };
  // The cards are memoized, so what they call has to stay the same.
  const latest = useRef({ toggle, drag });
  latest.current = { toggle, drag };
  const actions = useMemo(
    (): CardActions => ({
      focus: setActive,
      toggle: (id) => latest.current.toggle(id),
      drag: (id, from) => latest.current.drag(id, from),
      dragEnd,
    }),
    []
  );

  const focusCard = (card: Element | null | undefined) =>
    card?.querySelector<HTMLElement>(".list-card-title, .list-more")?.focus();
  const currentCard = () => scroller.current!.querySelector('[data-active="true"]');
  const moveDown = (delta: 1 | -1) => {
    const card = currentCard();
    if (!card) focusCard(scroller.current!.querySelector(".list-card"));
    else focusCard(delta > 0 ? card.nextElementSibling : card.previousElementSibling);
  };
  const moveAcross = (delta: 1 | -1) => {
    const card = currentCard();
    if (!card) return moveDown(1);
    const row = Array.from(card.parentElement!.children).indexOf(card);
    let column = card.closest(".list-column");
    while ((column = delta > 0 ? column!.nextElementSibling : column!.previousElementSibling)) {
      const cards = column.querySelectorAll(".list-card");
      if (cards.length) return focusCard(cards[Math.min(row, cards.length - 1)]);
    }
  };
  const group = "Board";
  useShortcut("j", () => moveDown(1), { description: "Next card", group });
  useShortcut("arrowdown", () => moveDown(1), { description: "Next card", group });
  useShortcut("k", () => moveDown(-1), { description: "Previous card", group });
  useShortcut("arrowup", () => moveDown(-1), { description: "Previous card", group });
  useShortcut("arrowright", () => moveAcross(1), { description: "Next column", group });
  useShortcut("arrowleft", () => moveAcross(-1), { description: "Previous column", group });
  useShortcut("x", () => toggle(active!), {
    description: "Select issue",
    group,
    enabled: active !== null,
  });

  const empty = ready && columns && !columns.some(({ count }) => count);
  return (
    <div
      ref={scroller}
      className="list-board"
      role="region"
      aria-label={`Board by ${GROUPS[groupBy].toLowerCase()}`}
      aria-busy={!columns}
      onScroll={(event) =>
        // Columns scroll as well, but only this element scrolls sideways.
        event.target === event.currentTarget &&
        setFirst(Math.max(0, Math.floor(event.currentTarget.scrollLeft / COLUMN) - 1))
      }
    >
      {empty && (
        <EmptyState title="No issues here">
          <p>Change the filters, or create an issue.</p>
        </EmptyState>
      )}
      {!empty && (
        <div className="list-columns" style={{ width: (columns?.length ?? 0) * COLUMN }}>
          {columns?.map((column, index) => {
            // The browser ends a drag when the element it started from goes away.
            const kept = dragged?.from === column.key;
            if ((index < first || index > first + visible) && !kept) return null;
            const ids = column.ids.slice(0, limitOf(column.key));
            const accepts = dragged && (dragged.ids.length > 1 || !kept);
            return (
              <section
                key={column.key}
                className="list-column"
                aria-label={column.name}
                style={{ left: index * COLUMN }}
                onDragOver={(event) => {
                  if (!accepts) return;
                  event.preventDefault();
                  event.dataTransfer.dropEffect = "move";
                  if (target !== column.key) setTarget(column.key);
                }}
                onDragLeave={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                    setTarget(null);
                  }
                }}
                onDrop={(event) => {
                  if (!accepts) return;
                  event.preventDefault();
                  change(dragged.ids, groupChanges(groupBy, column.key));
                  dragEnd();
                }}
              >
                <header className="list-column-header">
                  <GroupIcon groupBy={groupBy} group={column.key} />
                  <h2>{column.name}</h2>
                  <span className="list-muted">{column.count.toLocaleString()}</span>
                  <span className="list-space" />
                  <IconButton label={`New issue in ${column.name}`} onClick={() => onCreate(column.key)}>
                    <PlusIcon />
                  </IconButton>
                </header>
                {accepts && target === column.key && (
                  <div className="list-drop">Move to {column.name}</div>
                )}
                <ul className="list-cards">
                  {ids.map((id) => (
                    <Card
                      key={id}
                      id={id}
                      column={column.key}
                      active={active === id}
                      selected={selected.has(id)}
                      movable={movable}
                      directory={directory}
                      {...actions}
                    />
                  ))}
                  {column.count > ids.length && (
                    <li>
                      <button
                        type="button"
                        className="list-more"
                        onClick={() =>
                          setLimits({ ...limits, [column.key]: limitOf(column.key) + CARDS })
                        }
                      >
                        Show more ({(column.count - ids.length).toLocaleString()} left)
                      </button>
                    </li>
                  )}
                </ul>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
