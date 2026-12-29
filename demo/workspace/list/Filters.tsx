import React, { useEffect, useState } from "react";
import { PRIORITIES, STATUSES } from "../contract";
import type { Filters, ViewSpec } from "../contract";
import { Dot } from "../issue/pickers";
import {
  Avatar,
  Button,
  IconButton,
  Option,
  OptionList,
  Popover,
  PriorityIcon,
  StatusIcon,
  useDirectory,
} from "../ui/primitives";
import { CloseIcon, FilterIcon } from "./icons";
import { toggleFilter } from "./logic";

type Field = keyof Filters;
type Value = number | null;
type Directory = ReturnType<typeof useDirectory>;

const FIELDS: Record<Field, string> = {
  status: "Status",
  priority: "Priority",
  assignee: "Assignee",
  project: "Project",
  label: "Label",
};
const fields = Object.keys(FIELDS) as Field[];

function optionsOf(field: Field, { lists }: Directory, team: number | null): Option<Value>[] {
  switch (field) {
    case "status":
      return STATUSES.map((label, value) => ({ value, label, icon: <StatusIcon status={value} /> }));
    case "priority":
      return PRIORITIES.map((label, value) => ({
        value,
        label,
        icon: <PriorityIcon priority={value} />,
      }));
    case "assignee":
      return [
        { value: null, label: "No assignee", icon: <Avatar person={null} /> },
        ...lists.people.map((person) => ({
          value: person.id,
          label: person.name,
          icon: <Avatar person={person} />,
        })),
      ];
    case "project":
      return [
        { value: null, label: "No project" },
        ...lists.projects
          .filter((project) => team === null || project.team === team)
          .map(({ id, name, color }) => ({ value: id, label: name, icon: <Dot color={color} /> })),
      ];
    case "label":
      return lists.labels.map(({ id, name, color }) => ({
        value: id,
        label: name,
        icon: <Dot color={color} />,
      }));
  }
}

function nameOf(field: Field, value: Value, { people, projects, labels }: Directory) {
  if (field === "status") return STATUSES[value!];
  if (field === "priority") return PRIORITIES[value!];
  if (value === null) return field === "assignee" ? "No assignee" : "No project";
  return { assignee: people, project: projects, label: labels }[field][value]?.name;
}

interface Props {
  view: ViewSpec;
  onChange(view: ViewSpec): void;
}

function Values({ field, view, onChange }: Props & { field: Field }) {
  const directory = useDirectory();
  const team = view.scope.type === "team" ? view.scope.id : null;
  return (
    <OptionList<Value>
      multiple
      placeholder={`Filter by ${FIELDS[field].toLowerCase()}`}
      options={optionsOf(field, directory, team)}
      selected={view.filters[field] ?? []}
      onSelect={(value) =>
        onChange({ ...view, filters: toggleFilter(view.filters, field, value as number) })
      }
    />
  );
}

/** Asks for the field first, then for its values. */
function AddFilter(props: Props) {
  const [field, setField] = useState<Field | null>(null);
  return field ? (
    <Values key={field} field={field} {...props} />
  ) : (
    <OptionList<Field>
      placeholder="Filter by"
      options={fields.map((value) => ({ value, label: FIELDS[value] }))}
      selected={fields.filter((value) => props.view.filters[value]?.length)}
      onSelect={setField}
    />
  );
}

export function FilterMenu(props: Props) {
  return (
    <Popover
      trigger={(trigger) => (
        <Button {...trigger} variant="ghost" size="small" icon={<FilterIcon />}>
          Filter
        </Button>
      )}
    >
      {() => <AddFilter {...props} />}
    </Popover>
  );
}

export function FilterChips({ view, onChange }: Props) {
  const directory = useDirectory();
  const active = fields.filter((field) => view.filters[field]?.length);
  if (!active.length && !view.query) return null;
  return (
    <div className="list-filters" role="group" aria-label="Filters">
      {active.map((field) => {
        const values = view.filters[field] as Value[];
        const names = values.map((value) => nameOf(field, value, directory) ?? "Unknown");
        const { [field]: _removed, ...rest } = view.filters;
        return (
          <span key={field} className="list-chip">
            <Popover
              trigger={(trigger) => (
                <button {...trigger} type="button" className="list-chip-edit">
                  <span className="list-muted">{FIELDS[field]} is</span>{" "}
                  {names.length > 2 ? `any of ${names.length}` : names.join(" or ")}
                </button>
              )}
            >
              {() => <Values field={field} view={view} onChange={onChange} />}
            </Popover>
            <IconButton
              label={`Remove ${FIELDS[field].toLowerCase()} filter`}
              onClick={() => onChange({ ...view, filters: rest })}
            >
              <CloseIcon />
            </IconButton>
          </span>
        );
      })}
      {view.query && (
        <span className="list-chip">
          <span className="list-chip-edit">
            <span className="list-muted">Text is</span> {view.query}
          </span>
          <IconButton label="Remove text filter" onClick={() => onChange({ ...view, query: "" })}>
            <CloseIcon />
          </IconButton>
        </span>
      )}
      <Button
        variant="ghost"
        size="small"
        onClick={() => onChange({ ...view, query: "", filters: {} })}
      >
        Clear all
      </Button>
    </div>
  );
}

export function TextFilter({ view, onChange }: Props) {
  const [text, setText] = useState(view.query);
  // The view follows every keystroke at once, so this only changes text that was set elsewhere.
  useEffect(() => setText(view.query), [view.query]);
  return (
    <input
      type="search"
      className="list-query"
      aria-label="Filter by text"
      placeholder="Filter by text"
      value={text}
      onChange={(e) => {
        setText(e.target.value);
        onChange({ ...view, query: e.target.value });
      }}
    />
  );
}
