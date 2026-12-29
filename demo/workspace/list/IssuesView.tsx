import React, { ReactNode, useCallback, useEffect, useRef, useState } from "react";
import "./list.css";
import { issuesDeleted } from "../contract";
import type { GroupBy, NewIssue, OrderBy, ViewSpec } from "../contract";
import {
  AssigneePicker,
  LabelsPicker,
  PriorityPicker,
  ProjectPicker,
  StatusPicker,
  undoAction,
} from "../issue/pickers";
import { dispatch, useSelect } from "../runtime";
import { Button, Dialog, IconButton, OptionList, Popover, toast, useDirectory } from "../ui/primitives";
import { openCreateIssue } from "../ui/route";
import { useShortcut } from "../ui/shortcuts";
import { Board } from "./Board";
import { FilterChips, FilterMenu, TextFilter } from "./Filters";
import { BoardIcon, CloseIcon, ListIcon, PlusIcon, TrashIcon } from "./icons";
import { List } from "./List";
import { createDefaults, GROUPS, MAX_SELECTED, viewKey } from "./logic";

const ORDERS: Record<OrderBy, string> = {
  priority: "Priority",
  updated: "Last updated",
  created: "Created",
  due: "Due date",
  points: "Estimate",
  title: "Title",
};

const NONE: ReadonlySet<number> = new Set();

export type Selection = ReadonlySet<number>;

/** What the list and the board have in common. */
export interface LayoutProps {
  view: ViewSpec;
  selected: Selection;
  onSelect(selected: Selection): void;
  /** Opens the dialog for a new issue in this group. */
  onCreate(group: string): void;
}

function Choice<T extends string>(props: {
  name: string;
  value: T;
  options: Record<T, string>;
  onChange(value: T): void;
}) {
  const { name, value, options, onChange } = props;
  return (
    <Popover
      align="end"
      trigger={(trigger) => (
        <Button {...trigger} variant="ghost" size="small">
          <span className="list-muted">{name}:</span> {options[value]}
        </Button>
      )}
    >
      {(close) => (
        <OptionList<T>
          placeholder={name}
          options={(Object.keys(options) as T[]).map((key) => ({ value: key, label: options[key] }))}
          selected={[value]}
          onSelect={(next) => {
            close();
            onChange(next);
          }}
        />
      )}
    </Popover>
  );
}

const plural = (count: number) => `${count.toLocaleString()} ${count === 1 ? "issue" : "issues"}`;

function BulkBar({ ids, onClear, onDelete }: { ids: number[]; onClear(): void; onDelete(): void }) {
  // Several issues rarely agree, so only a single one shows its values.
  const first = useSelect("issueRow", ids[0]!);
  const row = ids.length === 1 && first?.id === ids[0] ? first : null;
  return (
    <div className="list-bulk" role="toolbar" aria-label="Selected issues">
      <span className="list-bulk-count" role="status">
        {ids.length.toLocaleString()} selected
      </span>
      <span data-picker="status">
        <StatusPicker ids={ids} value={row?.status}>
          Status
        </StatusPicker>
      </span>
      <span data-picker="priority">
        <PriorityPicker ids={ids} value={row?.priority}>
          Priority
        </PriorityPicker>
      </span>
      <span data-picker="assignee">
        <AssigneePicker ids={ids} value={row?.assignee}>
          Assignee
        </AssigneePicker>
      </span>
      <span data-picker="labels">
        <LabelsPicker ids={ids} value={row?.labels}>
          Labels
        </LabelsPicker>
      </span>
      <ProjectPicker ids={ids} value={row?.project}>
        Project
      </ProjectPicker>
      <Button variant="danger" size="small" icon={<TrashIcon />} onClick={onDelete}>
        Delete
      </Button>
      <IconButton label="Clear selection" onClick={onClear}>
        <CloseIcon />
      </IconButton>
    </div>
  );
}

function DeleteDialog({ ids, onClose, onDeleted }: { ids: number[]; onClose(): void; onDeleted(): void }) {
  return (
    <Dialog title={`Delete ${plural(ids.length)}?`} onClose={onClose}>
      <p>Comments and links to other issues go with {ids.length === 1 ? "it" : "them"}.</p>
      <div className="list-dialog-actions">
        <Button onClick={onClose}>Cancel</Button>
        <Button
          variant="danger"
          onClick={() => {
            dispatch(issuesDeleted({ ids }));
            toast(`Deleted ${plural(ids.length)}`, undoAction);
            onDeleted();
          }}
        >
          Delete
        </Button>
      </div>
    </Dialog>
  );
}

/** Mounted to ask for every id once, since a list only knows its own window. */
function AllIds({ view, onLoaded }: { view: ViewSpec; onLoaded(ids: number[]): void }) {
  const ids = useSelect("issueIds", view);
  useEffect(() => {
    if (ids) onLoaded(ids);
  }, [ids]);
  return null;
}

/** Mounted to ask for the team of a new issue's cycle. */
function CycleTeam({ id, onLoaded }: { id: number; onLoaded(team: number | undefined): void }) {
  const cycle = useSelect("cycle", id);
  useEffect(() => {
    if (cycle !== undefined) onLoaded(cycle?.team);
  }, [cycle]);
  return null;
}

export function IssuesView({
  view,
  onChange,
  title,
  header,
}: {
  view: ViewSpec;
  onChange(view: ViewSpec): void;
  title: string;
  header?: ReactNode;
}) {
  const root = useRef<HTMLElement>(null);
  const { projects } = useDirectory();
  // No issues, only the groups and their sizes.
  const groups = useSelect("board", view, 0);
  const total = groups?.reduce((sum, { count }) => sum + count, 0);

  const [selected, setSelected] = useState(NONE);
  const [selectingAll, setSelectingAll] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [creating, setCreating] = useState<Partial<NewIssue> | null>(null);
  const clear = useCallback(() => setSelected(NONE), []);

  const key = viewKey(view);
  useEffect(() => {
    clear();
    setSelectingAll(false);
  }, [key]);

  const create = (group?: string) => {
    const defaults = createDefaults(view, projects, group);
    if (defaults.cycle != null && defaults.team === undefined) setCreating(defaults);
    else openCreateIssue(defaults);
  };

  const openPicker = (name: string) => {
    const target = root.current!.querySelector(selected.size ? ".list-bulk" : '[data-active="true"]');
    if (!selected.size) target?.scrollIntoView({ block: "nearest" });
    target?.querySelector<HTMLElement>(`[data-picker="${name}"] button`)?.click();
  };
  const group = "Issues";
  useShortcut("s", () => openPicker("status"), { description: "Change status", group });
  useShortcut("p", () => openPicker("priority"), { description: "Change priority", group });
  useShortcut("a", () => openPicker("assignee"), { description: "Assign", group });
  useShortcut("l", () => openPicker("labels"), { description: "Change labels", group });
  useShortcut("mod+a", () => setSelectingAll(true), { description: "Select all", group });
  useShortcut("escape", clear, {
    description: "Clear selection",
    group,
    enabled: selected.size > 0,
  });

  const ids = [...selected];
  const layout = { view, selected, onSelect: setSelected, onCreate: create };
  return (
    <section ref={root} className="list-view" aria-label={title}>
      <header className="list-header">
        <h1>{title}</h1>
        {total !== undefined && <span className="list-muted">{plural(total)}</span>}
        {header}
        <Button className="list-new" size="small" icon={<PlusIcon />} onClick={() => create()}>
          New issue
        </Button>
      </header>
      <div className="list-toolbar">
        <FilterMenu view={view} onChange={onChange} />
        <TextFilter view={view} onChange={onChange} />
        <span className="list-space" />
        <Choice
          name="Group"
          value={view.groupBy}
          options={GROUPS}
          onChange={(groupBy: GroupBy) => onChange({ ...view, groupBy, collapsed: [] })}
        />
        <Choice
          name="Order"
          value={view.orderBy}
          options={ORDERS}
          onChange={(orderBy: OrderBy) => onChange({ ...view, orderBy })}
        />
        <span className="list-layouts" role="group" aria-label="Layout">
          <IconButton
            label="List"
            aria-pressed={view.layout === "list"}
            onClick={() => onChange({ ...view, layout: "list" })}
          >
            <ListIcon />
          </IconButton>
          <IconButton
            label="Board"
            aria-pressed={view.layout === "board"}
            onClick={() => onChange({ ...view, layout: "board" })}
          >
            <BoardIcon />
          </IconButton>
        </span>
      </div>
      <FilterChips view={view} onChange={onChange} />

      {/* Old groups must not be read as the new kind: a person's id as a status, say. */}
      {view.layout === "board" ? (
        <Board key={view.groupBy} {...layout} />
      ) : (
        <List key={view.groupBy} {...layout} groups={groups} onChange={onChange} />
      )}

      {ids.length > 0 && <BulkBar ids={ids} onClear={clear} onDelete={() => setDeleting(true)} />}
      {deleting && (
        <DeleteDialog
          ids={ids}
          onClose={() => setDeleting(false)}
          onDeleted={() => {
            setDeleting(false);
            clear();
          }}
        />
      )}
      {selectingAll && (
        <AllIds
          view={view}
          onLoaded={(all) => {
            setSelectingAll(false);
            setSelected(new Set(all));
            if (all.length === MAX_SELECTED) toast(`Selected the first ${plural(MAX_SELECTED)}`);
          }}
        />
      )}
      {creating && (
        <CycleTeam
          id={creating.cycle!}
          onLoaded={(team) => {
            setCreating(null);
            openCreateIssue({ ...creating, team });
          }}
        />
      )}
    </section>
  );
}
