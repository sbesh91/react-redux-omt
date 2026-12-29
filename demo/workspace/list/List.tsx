import React, { memo, RefObject, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { DONE, NOW } from "../contract";
import type { Group, GroupBy, IssueList, ListItem, ViewSpec } from "../contract";
import { AssigneePicker, LabelsPicker, PriorityPicker, StatusPicker } from "../issue/pickers";
import { useSelect } from "../runtime";
import {
  EmptyState,
  formatDate,
  IconButton,
  LabelChip,
  timeAgo,
  toast,
  useDirectory,
} from "../ui/primitives";
import { href, navigate } from "../ui/route";
import { useShortcut } from "../ui/shortcuts";
import { GroupIcon } from "./GroupIcon";
import { BlockedIcon, CaretIcon, PlusIcon, SubIssueIcon, TagIcon } from "./icons";
import type { LayoutProps, Selection } from "./IssuesView";
import { MAX_SELECTED, ROW, viewKey, windowSize, windowStart } from "./logic";

type Directory = ReturnType<typeof useDirectory>;

/** The row the keyboard is on. The key is empty until the store has said what is there. */
interface Position {
  index: number;
  key: string;
}
/** Where each view was left, for coming back from an issue. */
const left = new Map<string, { top: number; active: Position | null }>();

const keyOf = (item: ListItem) =>
  item.kind === "issue" ? `issue-${item.id}` : `group-${item.group.key}`;
const domId = (key: string) => `list-${key}`;
const issueIn = (key: string) => (key.startsWith("issue-") ? Number(key.slice(6)) : null);

const openIssue = (id: number) => navigate({ page: "issue", id });

export const dueClass = (at: number, status: number) =>
  at < NOW && status < DONE ? "list-late" : "list-muted";

interface RowActions {
  focus(position: Position): void;
  toggle(id: number, index: number, extend: boolean): void;
}

const Row = memo(function Row(
  props: { id: number; index: number; active: boolean; selected: boolean; directory: Directory } & RowActions
) {
  const { id, index, active, selected, directory, focus, toggle } = props;
  const issue = useSelect("issueRow", id);
  const key = `issue-${id}`;
  const ids = useMemo(() => [id], [id]);
  if (!issue) return null;
  const project = issue.project === null ? undefined : directory.projects[issue.project];
  return (
    <div
      role="row"
      id={domId(key)}
      aria-rowindex={index + 1}
      aria-selected={selected}
      data-active={active}
      className="list-row"
      style={{ top: index * ROW }}
      onFocus={() => focus({ index, key })}
      onClick={(event) => {
        if ((event.target as Element).closest("a, button, input, label")) return;
        focus({ index, key });
        openIssue(id);
      }}
    >
      <label role="gridcell" className="list-check">
        <input
          type="checkbox"
          aria-label={`Select ${issue.key}`}
          checked={selected}
          // Change events do not say whether shift is down.
          onChange={(event) => toggle(id, index, (event.nativeEvent as MouseEvent).shiftKey)}
        />
      </label>
      <span role="gridcell" data-picker="priority">
        <PriorityPicker compact ids={ids} value={issue.priority} />
      </span>
      <span role="gridcell" className="list-key">
        {issue.key}
      </span>
      <span role="gridcell" data-picker="status">
        <StatusPicker compact ids={ids} value={issue.status} />
      </span>
      <span role="gridcell" className="list-title">
        <a href={href({ page: "issue", id })}>{issue.title}</a>
        {issue.subIssues && (
          <span className="list-mark" title="Sub-issues done">
            <SubIssueIcon />
            {issue.subIssues.done}/{issue.subIssues.total}
            <span className="list-hidden"> sub-issues done</span>
          </span>
        )}
        {issue.blocked && (
          <span className="list-mark list-late" title="Blocked">
            <BlockedIcon />
            <span className="list-hidden">Blocked</span>
          </span>
        )}
      </span>
      <span role="gridcell" className="list-labels" data-picker="labels">
        <LabelsPicker ids={ids} value={issue.labels}>
          <span className="list-hidden">Labels: </span>
          <span className={issue.labels.length ? "list-tag list-tag-narrow" : "list-tag"}>
            <TagIcon />
          </span>
          {issue.labels.map(
            (label) =>
              directory.labels[label] && <LabelChip key={label} label={directory.labels[label]!} />
          )}
        </LabelsPicker>
      </span>
      <span role="gridcell" className="list-project list-muted">
        {project?.name}
      </span>
      <span role="gridcell" className="list-due">
        {issue.dueDate !== null && (
          <span className={dueClass(issue.dueDate, issue.status)} title="Due date">
            {formatDate(issue.dueDate)}
          </span>
        )}
      </span>
      <span role="gridcell" data-picker="assignee">
        <AssigneePicker compact ids={ids} value={issue.assignee} />
      </span>
      <span role="gridcell" className="list-updated list-muted" title="Last updated">
        {timeAgo(issue.updatedAt)}
      </span>
    </div>
  );
});

interface GroupProps {
  group: Group;
  groupBy: GroupBy;
  collapsed: boolean;
  onToggle(): void;
  onCreate(): void;
  /** For the copy that sticks to the top, since the row itself is there for the keyboard. */
  tabIndex?: number;
}

function GroupContent({ group, groupBy, collapsed, onToggle, onCreate, tabIndex }: GroupProps) {
  return (
    <>
      <span role="gridcell">
        <button
          type="button"
          className="list-group-toggle"
          aria-expanded={!collapsed}
          tabIndex={tabIndex}
          onClick={onToggle}
        >
          <span className="list-caret">
            <CaretIcon />
          </span>
          <GroupIcon groupBy={groupBy} group={group.key} />
          {group.name} <span className="list-muted">{group.count.toLocaleString()}</span>
        </button>
      </span>
      <span role="gridcell">
        <IconButton label={`New issue in ${group.name}`} tabIndex={tabIndex} onClick={onCreate}>
          <PlusIcon />
        </IconButton>
      </span>
    </>
  );
}

interface Header {
  at: number;
  group: Group;
}

/** The group of the top row. Has its own state, so that scrolling does not render the list. */
function StickyHeader(props: {
  headers: Header[];
  scroller: RefObject<HTMLElement>;
  children(header: Header): JSX.Element;
}) {
  const { headers, scroller, children } = props;
  const [index, setIndex] = useState(-1);
  // Not a layout effect, which would run before the parent's ref is set.
  useEffect(() => {
    const element = scroller.current!;
    const update = () => {
      const next = headers.findIndex(({ at }) => at * ROW > element.scrollTop);
      setIndex((next < 0 ? headers.length : next) - 1);
    };
    update();
    element.addEventListener("scroll", update, { passive: true });
    return () => element.removeEventListener("scroll", update);
  }, [headers]);
  const header = headers[index];
  return header ? (
    <div className="list-group list-sticky" aria-hidden="true">
      {children(header)}
    </div>
  ) : null;
}

/** Mounted to ask once for rows outside the window. */
function Range(props: { view: ViewSpec; first: number; count: number; onLoaded(items: ListItem[]): void }) {
  const list = useSelect("issueList", props.view, props.first, props.count);
  useEffect(() => {
    if (list) props.onLoaded(list.items);
  }, [list]);
  return null;
}

const withIssues = (base: Selection, items: ListItem[]): Selection =>
  new Set([...base, ...items.flatMap((item) => (item.kind === "issue" ? [item.id] : []))]);

export function List({
  view,
  groups,
  selected,
  onSelect,
  onCreate,
  onChange,
}: LayoutProps & { groups: Group[] | undefined; onChange(view: ViewSpec): void }) {
  const key = viewKey(view);
  const scroller = useRef<HTMLDivElement>(null);
  const directory = useDirectory();
  const ready = useSelect("status")?.phase === "ready";

  const [restored] = useState(() => left.get(key));
  const [active, setActive] = useState<Position | null>(restored?.active ?? null);
  const [start, setStart] = useState(() => windowStart(restored?.top ?? 0));
  const [count, setCount] = useState(() => windowSize(window.innerHeight));
  const list: IssueList | undefined = useSelect("issueList", view, start, count);
  const items = list?.items ?? [];
  const itemAt = (index: number) => (list ? items[index - list.first] : undefined);

  useLayoutEffect(() => {
    const element = scroller.current!;
    const observer = new ResizeObserver(() => setCount(windowSize(element.clientHeight)));
    observer.observe(element);
    if (document.activeElement === document.body) element.focus({ preventScroll: true });
    return () => observer.disconnect();
  }, []);

  // The position can only be restored once the list is as tall as it was.
  const filled = !!list?.length;
  const waiting = useRef(restored?.top);
  useLayoutEffect(() => {
    if (!filled || !waiting.current) return;
    scroller.current!.scrollTop = waiting.current;
    waiting.current = undefined;
  }, [filled]);

  const shownKey = useRef(key);
  useLayoutEffect(() => {
    if (shownKey.current === key) return;
    shownKey.current = key;
    waiting.current = undefined;
    scroller.current!.scrollTop = 0;
    setStart(0);
    setActive(null);
  }, [key]);

  useEffect(() => {
    left.set(key, { top: waiting.current ?? scroller.current!.scrollTop, active });
  }, [key, active]);

  // Follows the focused issue when live updates move it, or stays in place if it is gone.
  useLayoutEffect(() => {
    if (!active || !list) return;
    const found = active.key ? items.findIndex((item) => keyOf(item) === active.key) : -1;
    const index = found < 0 ? Math.min(active.index, list.length - 1) : list.first + found;
    const item = itemAt(index);
    const next = item ? keyOf(item) : index === active.index ? active.key : "";
    if (index < 0) setActive(null);
    else if (index !== active.index || next !== active.key) setActive({ index, key: next });
  }, [list, active]);

  // Selection

  /** Where a range starts, and what was selected without it. */
  const anchor = useRef<(Position & { base: Selection; moving: boolean }) | null>(null);
  useEffect(() => {
    if (!selected.size) anchor.current = null;
  }, [selected]);
  const [range, setRange] = useState<{ first: number; count: number; base: Selection } | null>(null);

  const selectTo = (index: number) => {
    const from = anchor.current ?? { index, key: "", base: selected };
    const found = from.key ? items.findIndex((item) => keyOf(item) === from.key) : -1;
    const origin = found < 0 ? from.index : list!.first + found;
    let first = Math.min(origin, index);
    let rows = Math.abs(origin - index) + 1;
    if (rows > MAX_SELECTED) {
      toast(`At most ${MAX_SELECTED.toLocaleString()} rows can be selected at once`);
      if (index < origin) first = origin - MAX_SELECTED + 1;
      rows = MAX_SELECTED;
    }
    if (itemAt(first) && itemAt(first + rows - 1)) {
      const at = first - list!.first;
      setRange(null);
      onSelect(withIssues(from.base, items.slice(at, at + rows)));
    } else setRange({ first, count: rows, base: from.base });
  };

  const toggle = (id: number, index: number, extend: boolean) => {
    if (extend && anchor.current) return selectTo(index);
    const next = new Set(selected);
    if (!next.delete(id)) next.add(id);
    anchor.current = { index, key: `issue-${id}`, base: next, moving: false };
    onSelect(next);
  };

  // The rows are memoized, so what they call has to stay the same.
  const latest = useRef(toggle);
  latest.current = toggle;
  const actions = useMemo(
    (): RowActions => ({
      focus: setActive,
      toggle: (...args) => latest.current(...args),
    }),
    []
  );

  // Keyboard

  const move = (delta: number, extend = false) => {
    if (!list?.length) return;
    const element = scroller.current!;
    const { scrollTop, clientHeight } = element;
    const index = active
      ? Math.max(0, Math.min(active.index + delta, list.length - 1))
      : Math.min(Math.ceil(scrollTop / ROW), list.length - 1);
    if (extend) {
      if (!anchor.current?.moving) {
        const from = active ?? { index, key: "" };
        anchor.current = { ...from, base: selected, moving: true };
      }
      selectTo(index);
    } else if (anchor.current) anchor.current.moving = false;

    const item = itemAt(index);
    setActive({ index, key: item ? keyOf(item) : "" });
    // The sticky header covers the first row, and the bulk bar the last two.
    const covered = selected.size || extend ? ROW * 2 : 0;
    if (index * ROW < scrollTop + ROW) element.scrollTop = (index - 1) * ROW;
    else if ((index + 1) * ROW > scrollTop + clientHeight - covered) {
      element.scrollTop = (index + 1) * ROW - clientHeight + covered;
    }
    element.focus({ preventScroll: true });
  };

  const headers = useMemo(() => {
    const result: Header[] = [];
    if (view.groupBy === "none") return result;
    let at = 0;
    for (const group of groups ?? []) {
      if (!group.count) continue;
      result.push({ at, group });
      at += 1 + (view.collapsed.includes(group.key) ? 0 : group.count);
    }
    return result;
  }, [groups, view.groupBy, view.collapsed]);

  const toggleGroup = (group: string) => {
    const { collapsed } = view;
    const top = headers.find((header) => header.group.key === group)?.at;
    onChange({
      ...view,
      collapsed: collapsed.includes(group)
        ? collapsed.filter((other) => other !== group)
        : [...collapsed, group],
    });
    // Its header was only on screen as the sticky one, so go where it really is.
    const element = scroller.current!;
    if (top !== undefined && top * ROW < element.scrollTop) element.scrollTop = top * ROW;
  };

  const activeIssue = active ? issueIn(active.key) : null;
  const group = "List";
  useShortcut("j", () => move(1), { description: "Next row", group });
  useShortcut("arrowdown", () => move(1), { description: "Next row", group });
  useShortcut("k", () => move(-1), { description: "Previous row", group });
  useShortcut("arrowup", () => move(-1), { description: "Previous row", group });
  useShortcut("shift+j", () => move(1, true), { description: "Extend selection down", group });
  useShortcut("shift+arrowdown", () => move(1, true), {
    description: "Extend selection down",
    group,
  });
  useShortcut("shift+k", () => move(-1, true), { description: "Extend selection up", group });
  useShortcut("shift+arrowup", () => move(-1, true), { description: "Extend selection up", group });
  useShortcut("x", () => toggle(activeIssue!, active!.index, false), {
    description: "Select issue",
    group,
    enabled: activeIssue !== null,
  });
  useShortcut("shift+x", () => toggle(activeIssue!, active!.index, true), {
    description: "Select from the last selected issue",
    group,
    enabled: activeIssue !== null,
  });
  useShortcut(
    "enter",
    () => {
      if (activeIssue !== null) openIssue(activeIssue);
      else toggleGroup(active!.key.slice("group-".length));
    },
    { description: "Open issue, or collapse group", group, enabled: !!active?.key }
  );

  const row = (id: number, index: number) => (
    <Row
      key={id}
      id={id}
      index={index}
      active={activeIssue === id}
      selected={selected.has(id)}
      directory={directory}
      {...actions}
    />
  );
  const groupProps = (header: Group): GroupProps => ({
    group: header,
    groupBy: view.groupBy,
    collapsed: view.collapsed.includes(header.key),
    onToggle: () => toggleGroup(header.key),
    onCreate: () => onCreate(header.key),
  });
  const rendered = active && items.some((item) => keyOf(item) === active.key);

  if (ready && list?.total === 0) {
    return (
      <div ref={scroller} className="list-scroller" tabIndex={-1}>
        <EmptyState title="No issues here">
          <p>Change the filters, or create an issue.</p>
        </EmptyState>
      </div>
    );
  }
  return (
    <div
      ref={scroller}
      className="list-scroller"
      role="grid"
      aria-label="Issues"
      aria-rowcount={list?.length}
      aria-multiselectable="true"
      aria-busy={!list || list.first !== start}
      aria-activedescendant={active?.key ? domId(active.key) : undefined}
      tabIndex={0}
      onScroll={(event) => {
        const top = event.currentTarget.scrollTop;
        setStart(windowStart(top));
        left.set(key, { top, active });
      }}
    >
      <StickyHeader headers={headers} scroller={scroller}>
        {({ group: header }) => <GroupContent {...groupProps(header)} tabIndex={-1} />}
      </StickyHeader>
      {/* Its background draws skeleton rows, which show wherever a row has no data yet. */}
      <div
        role="presentation"
        className="list-rows"
        style={{ height: list?.length ? list.length * ROW : "100%" }}
      >
        {items.map((item, i) => {
          const index = list!.first + i;
          if (item.kind === "issue") return row(item.id, index);
          const position = { index, key: keyOf(item) };
          return (
            <div
              key={position.key}
              role="row"
              id={domId(position.key)}
              aria-rowindex={index + 1}
              data-active={active?.key === position.key}
              className="list-group"
              style={{ top: index * ROW }}
              onFocus={() => setActive(position)}
            >
              <GroupContent {...groupProps(item.group)} />
            </div>
          );
        })}
        {/* Scrolled out of the window, but the keyboard is still on it. */}
        {active && activeIssue !== null && !rendered && row(activeIssue, active.index)}
      </div>
      {range && (
        <Range
          key={`${range.first} ${range.count}`}
          view={view}
          first={range.first}
          count={range.count}
          onLoaded={(loaded) => {
            setRange(null);
            onSelect(withIssues(range.base, loaded));
          }}
        />
      )}
    </div>
  );
}
