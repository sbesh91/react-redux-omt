import React, { ReactNode, useState } from "react";
import "./issue.css";
import { IssueChanges, issuesChanged, ME, now, PRIORITIES, Project, STATUSES, undone } from "../contract";
import { dispatch, useSelect } from "../runtime";
import {
  Avatar,
  Button,
  formatDate,
  LabelChip,
  Option,
  OptionList,
  Popover,
  PriorityIcon,
  StatusIcon,
  toast,
  useDirectory,
} from "../ui/primitives";
import { calendarIcon, cycleIcon, pointsIcon } from "./icons";

export interface PickerProps<T> {
  /** The issues to change. */
  ids: number[];
  /** What they have in common. Undefined when they differ. */
  value: T | undefined;
  compact?: boolean;
  children?: ReactNode;
  /** Called in place of `change`. */
  onChange?(value: T): void;
}

export const undoAction = { label: "Undo", run: () => dispatch(undone()) };

export function change(ids: number[], changes: IssueChanges) {
  if (!ids.length) return;
  dispatch(issuesChanged({ ids, changes, at: now(), actor: ME }));
  if (ids.length > 1) toast(`Updated ${ids.length} issues`, undoAction);
}

/** Only the button. What `menu` renders, and any store subscription in it, exists while it is open. */
export function Picker(props: {
  name: string;
  face: ReactNode;
  menu(close: () => void): ReactNode;
  compact?: boolean;
  children?: ReactNode;
}) {
  const { name, face, menu, compact, children } = props;
  return (
    <Popover
      trigger={(trigger) => (
        <button
          type="button"
          {...trigger}
          title={name}
          className={compact ? "issue-picker issue-picker-compact" : "issue-picker"}
        >
          {children ?? (
            <>
              <span className="issue-hidden">{name}: </span>
              {face}
            </>
          )}
        </button>
      )}
    >
      {menu}
    </Popover>
  );
}

export const Face = ({ icon, children }: { icon?: ReactNode; children: ReactNode }) => (
  <>
    {icon}
    <span className="issue-face">{children}</span>
  </>
);

export function Menu<T>(props: {
  name: string;
  options: Option<T>[];
  value: T | undefined;
  onSelect(value: T): void;
  close(): void;
}) {
  const { name, options, value, onSelect, close } = props;
  return (
    <OptionList
      options={options}
      selected={value === undefined ? [] : [value]}
      placeholder={`${name}...`}
      onSelect={(next) => {
        close();
        if (next !== value) onSelect(next);
      }}
    />
  );
}

const statusOptions = STATUSES.map((label, value) => ({
  value,
  label,
  icon: <StatusIcon status={value} />,
}));

export function StatusPicker({ ids, value, compact, children, onChange }: PickerProps<number>) {
  const set = onChange ?? ((status: number) => change(ids, { status }));
  return (
    <Picker
      name="Status"
      compact={compact}
      face={
        value === undefined ? (
          <Face>Mixed</Face>
        ) : (
          <Face icon={<StatusIcon status={value} />}>{STATUSES[value]}</Face>
        )
      }
      menu={(close) => (
        <Menu name="Status" options={statusOptions} value={value} onSelect={set} close={close} />
      )}
    >
      {children}
    </Picker>
  );
}

const priorityOptions = PRIORITIES.map((label, value) => ({
  value,
  label,
  icon: <PriorityIcon priority={value} />,
}));

export function PriorityPicker({ ids, value, compact, children, onChange }: PickerProps<number>) {
  const set = onChange ?? ((priority: number) => change(ids, { priority }));
  return (
    <Picker
      name="Priority"
      compact={compact}
      face={
        value === undefined ? (
          <Face>Mixed</Face>
        ) : (
          <Face icon={<PriorityIcon priority={value} />}>{PRIORITIES[value]}</Face>
        )
      }
      menu={(close) => (
        <Menu name="Priority" options={priorityOptions} value={value} onSelect={set} close={close} />
      )}
    >
      {children}
    </Picker>
  );
}

export function PersonFace({ id }: { id: number | null | undefined }) {
  const { people } = useDirectory();
  if (id === undefined) return <Face>Mixed</Face>;
  const person = id === null ? null : people[id] ?? null;
  return <Face icon={<Avatar person={person} size={18} />}>{person?.name ?? "Unassigned"}</Face>;
}

export function PeopleMenu<T extends number | null>(props: {
  name: string;
  /** Such as "Unassigned". */
  none?: Option<T>;
  value: T | undefined;
  onSelect(value: T): void;
  close(): void;
}) {
  const { people, teams, lists } = useDirectory();
  const { none, ...menu } = props;
  const me = people[ME];
  const everyone = me ? [me, ...lists.people.filter((p) => p.id !== ME)] : [];
  const options = everyone.map((person) => ({
    value: person.id as T,
    label: person.name,
    icon: <Avatar person={person} size={18} />,
    hint: person.id === ME ? "You" : teams[person.team]?.name,
  }));
  return <Menu {...menu} options={none ? [none, ...options] : options} />;
}

export function AssigneePicker(props: PickerProps<number | null>) {
  const { ids, value, compact, children, onChange } = props;
  return (
    <Picker
      name="Assignee"
      compact={compact}
      face={<PersonFace id={value} />}
      menu={(close) => (
        <PeopleMenu<number | null>
          name="Assignee"
          none={{ value: null, label: "Unassigned", icon: <Avatar person={null} size={18} /> }}
          value={value}
          onSelect={onChange ?? ((assignee) => change(ids, { assignee }))}
          close={close}
        />
      )}
    >
      {children}
    </Picker>
  );
}

function LabelsFace({ ids }: { ids: number[] | undefined }) {
  const { labels } = useDirectory();
  if (!ids) return <Face>Mixed</Face>;
  if (!ids.length) return <Face>No labels</Face>;
  return (
    <span className="issue-labels">
      {ids.map((id) => labels[id] && <LabelChip key={id} label={labels[id]!} />)}
    </span>
  );
}

function LabelsMenu({ ids, value, onChange }: PickerProps<number[]>) {
  const { lists } = useDirectory();
  // Owned here: a second click can come before a worker store has answered the first.
  const [chosen, setChosen] = useState(value ?? []);
  const options = lists.labels.map(({ id, name, color }) => ({
    value: id,
    label: name,
    icon: <Dot color={color} />,
  }));
  return (
    <OptionList
      multiple
      options={options}
      selected={chosen}
      placeholder={value ? "Labels..." : `Replace labels on ${ids.length} issues...`}
      onSelect={(id) => {
        const labels = chosen.includes(id) ? chosen.filter((l) => l !== id) : [...chosen, id];
        setChosen(labels);
        if (onChange) onChange(labels);
        else change(ids, { labels });
      }}
    />
  );
}

export function LabelsPicker(props: PickerProps<number[]>) {
  return (
    <Picker
      name="Labels"
      compact={props.compact}
      face={<LabelsFace ids={props.value} />}
      // A pick replaces the whole set, so one issue needs its labels loaded first.
      menu={() =>
        props.ids.length === 1 && !props.value ? <p className="issue-note">Loading labels</p> : <LabelsMenu {...props} />
      }
    >
      {props.children}
    </Picker>
  );
}

export const Dot = ({ color }: { color: string }) => (
  <span className="issue-dot" style={{ background: color }} />
);

function ProjectFace({ id }: { id: number | null | undefined }) {
  const { projects } = useDirectory();
  if (id === undefined) return <Face>Mixed</Face>;
  const project = id === null ? undefined : projects[id];
  return (
    <Face icon={<Dot color={project?.color ?? "var(--border)"} />}>
      {project?.name ?? "No project"}
    </Face>
  );
}

function ProjectMenu(props: {
  value: number | null | undefined;
  team?: number;
  onSelect(value: number | null): void;
  close(): void;
}) {
  const { teams, lists } = useDirectory();
  const { team, value, ...menu } = props;
  const shown = (project: Project) =>
    team === undefined || project.team === team || project.id === value;
  return (
    <Menu<number | null>
      {...menu}
      name="Project"
      value={value}
      options={[
        { value: null, label: "No project", icon: <Dot color="var(--border)" /> },
        ...lists.projects.filter(shown).map((project) => ({
          value: project.id,
          label: project.name,
          icon: <Dot color={project.color} />,
          hint: teams[project.team]?.name,
        })),
      ]}
    />
  );
}

/** With a `team`, offers only its projects. */
export function ProjectPicker(props: PickerProps<number | null> & { team?: number }) {
  const { ids, value, compact, children, onChange, team } = props;
  return (
    <Picker
      name="Project"
      compact={compact}
      face={<ProjectFace id={value} />}
      menu={(close) => (
        <ProjectMenu
          value={value}
          team={team}
          onSelect={onChange ?? ((project) => change(ids, { project }))}
          close={close}
        />
      )}
    >
      {children}
    </Picker>
  );
}

export function CycleName({ id, team }: { id: number; team: number }) {
  const cycle = useSelect("cycles", team)?.find((c) => c.id === id);
  return <>{cycle?.name ?? "Cycle"}</>;
}

function CycleMenu(props: {
  value: number | null | undefined;
  team: number;
  onSelect(value: number | null): void;
  close(): void;
}) {
  const { team, ...menu } = props;
  const cycles = useSelect("cycles", team);
  // The list keeps its highlighted row, so it starts once there are rows.
  if (!cycles) return <p className="issue-note">Loading cycles</p>;
  const current = cycles.filter((c) => c.state !== "past").sort((a, b) => a.start - b.start);
  const past = cycles.filter((c) => c.state === "past").sort((a, b) => b.start - a.start);
  return (
    <Menu<number | null>
      {...menu}
      name="Cycle"
      options={[
        { value: null, label: "No cycle", icon: cycleIcon },
        ...[...current, ...past].map((cycle) => ({
          value: cycle.id,
          label: cycle.name,
          icon: cycleIcon,
          hint: cycle.state === "past" ? formatDate(cycle.start) : cycle.state,
        })),
      ]}
    />
  );
}

export function CyclePicker(props: PickerProps<number | null> & { team: number }) {
  const { ids, value, compact, children, onChange, team } = props;
  return (
    <Picker
      name="Cycle"
      compact={compact}
      face={
        <Face icon={cycleIcon}>
          {value === undefined ? (
            "Mixed"
          ) : value === null ? (
            "No cycle"
          ) : (
            <CycleName key={team} id={value} team={team} />
          )}
        </Face>
      }
      menu={(close) => (
        <CycleMenu
          value={value}
          team={team}
          onSelect={onChange ?? ((cycle) => change(ids, { cycle }))}
          close={close}
        />
      )}
    >
      {children}
    </Picker>
  );
}

const pointsLabel = (points: number) =>
  points ? `${points} ${points === 1 ? "point" : "points"}` : "No estimate";
const pointsOptions = [0, 1, 2, 3, 5, 8, 13].map((value) => ({
  value,
  label: pointsLabel(value),
}));

export function PointsPicker({ ids, value, compact, children, onChange }: PickerProps<number>) {
  const set = onChange ?? ((points: number) => change(ids, { points }));
  return (
    <Picker
      name="Estimate"
      compact={compact}
      face={<Face icon={pointsIcon}>{value === undefined ? "Mixed" : pointsLabel(value)}</Face>}
      menu={(close) => (
        <Menu name="Estimate" options={pointsOptions} value={value} onSelect={set} close={close} />
      )}
    >
      {children}
    </Picker>
  );
}

const DAY = 86_400_000;
/** Dates are midnight UTC, as in the data set. */
const inDays = (days: number) => (Math.floor(now() / DAY) + days) * DAY;

/** A date typed in parts passes through years like 0002, so it waits for the button. */
function DateForm({ value, onSubmit }: { value: number | null; onSubmit(at: number): void }) {
  const [text, setText] = useState(value === null ? "" : new Date(value).toISOString().slice(0, 10));
  const at = Date.parse(text);
  const valid = at >= Date.UTC(2000, 0) && at < Date.UTC(2100, 0);
  return (
    <div className="issue-date">
      <input
        type="date"
        aria-label="Date"
        value={text}
        min="2000-01-01"
        max="2099-12-31"
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key !== "Enter" || !valid) return;
          e.preventDefault();
          onSubmit(at);
        }}
      />
      <Button
        type="button"
        size="small"
        disabled={!valid}
        onClick={() => onSubmit(at)}
      >
        Set
      </Button>
    </div>
  );
}

export function DueDatePicker(
  props: PickerProps<number | null> & { name?: string }
) {
  const { ids, value, compact, children, onChange, name = "Due date" } = props;
  const set = onChange ?? ((dueDate: number | null) => change(ids, { dueDate }));
  return (
    <Picker
      name={name}
      compact={compact}
      face={
        <Face icon={calendarIcon}>
          {value === undefined ? "Mixed" : value === null ? `No ${name.toLowerCase()}` : formatDate(value)}
        </Face>
      }
      menu={(close) => (
        <>
          <Menu<number | null>
            name={name}
            value={value}
            onSelect={set}
            close={close}
            options={[
              { value: null, label: `No ${name.toLowerCase()}` },
              ...[
                ["Today", 0] as const,
                ["Tomorrow", 1] as const,
                ["In a week", 7] as const,
                ["In two weeks", 14] as const,
                ["In a month", 30] as const,
              ].map(([label, days]) => ({
                value: inDays(days),
                label,
                hint: formatDate(inDays(days)),
              })),
            ]}
          />
          <DateForm
            value={value ?? null}
            onSubmit={(at) => {
              close();
              set(at);
            }}
          />
        </>
      )}
    >
      {children}
    </Picker>
  );
}

export function TeamPicker<T extends number | null>(props: {
  value: T;
  /** Such as "All teams". */
  none?: Option<T>;
  onChange(team: T): void;
}) {
  const { value, none, onChange } = props;
  const { teams, lists } = useDirectory();
  const team = value === null ? undefined : teams[value];
  return (
    <Picker
      name="Team"
      face={
        <Face icon={<Dot color={team?.color ?? "var(--border)"} />}>{team?.name ?? none?.label ?? "Team"}</Face>
      }
      menu={(close) => (
        <Menu
          name="Team"
          value={value}
          onSelect={onChange}
          close={close}
          options={[
            ...(none ? [none] : []),
            ...lists.teams.map((t) => ({
              value: t.id as T,
              label: t.name,
              icon: <Dot color={t.color} />,
              hint: t.key,
            })),
          ]}
        />
      )}
    />
  );
}
