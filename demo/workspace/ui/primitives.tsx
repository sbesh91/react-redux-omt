import "./primitives.css";
import React, { forwardRef } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { now, PRIORITIES, STATUSES } from "../contract";
import type { Label, Person, Progress, Project, SelectorMap, Table, Team } from "../contract";
import { useSelect } from "../runtime";
import { keyLabels } from "./shortcuts";

export { Dialog, Popover } from "./primitives-overlay";
export type { TriggerProps } from "./primitives-overlay";
export { OptionList } from "./primitives-options";
export type { Option } from "./primitives-options";
export { toast, ToastRegion } from "./primitives-toast";

const classes = (...names: (string | false | undefined)[]) => names.filter(Boolean).join(" ");

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "ghost" | "danger";
  size?: "small";
  icon?: ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant, size, icon, className, children, ...props }, ref) => (
    <button
      ref={ref}
      type="button"
      className={classes("ui-button", variant && `ui-${variant}`, size && `ui-${size}`, className)}
      {...props}
    >
      {icon && (
        <span className="ui-button-icon" aria-hidden={children ? true : undefined}>
          {icon}
        </span>
      )}
      {children}
    </button>
  )
);

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  children: ReactNode;
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ label, className, ...props }, ref) => (
    <button
      ref={ref}
      type="button"
      aria-label={label}
      title={label}
      className={classes("ui-icon-button", className)}
      {...props}
    />
  )
);

const initials = (name: string) => {
  const words = name.split(" ").filter(Boolean);
  return ((words[0]?.[0] ?? "") + (words.length > 1 ? words[words.length - 1]![0] : "")).toUpperCase();
};

export function Avatar({ person, size = 18 }: { person: Person | null; size?: number }) {
  if (!person) {
    return (
      <svg className="ui-icon" width={size} height={size} viewBox="0 0 18 18" role="img" aria-label="Unassigned">
        <circle cx="9" cy="9" r="8" {...ring} strokeWidth="1.25" strokeDasharray="2.4 1.8" />
        <circle cx="9" cy="7.25" r="2.25" fill="currentColor" />
        <path d="M4.9 13.4a4.2 4.2 0 0 1 8.2 0" {...ring} strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <span
      className="ui-avatar"
      role="img"
      aria-label={person.name}
      title={person.name}
      style={{
        width: size,
        height: size,
        fontSize: Math.round(size * 0.45),
        background: `color-mix(in srgb, ${person.color} 30%, var(--panel))`,
      }}
    >
      {initials(person.name)}
    </span>
  );
}

const ring = { fill: "none", stroke: "currentColor" };
/** A circle drawn as a stroke as wide as its radius, so a dash fills it like a pie. */
const Pie = ({ part }: { part: number }) => (
  <circle
    cx="7"
    cy="7"
    r="1.75"
    {...ring}
    strokeWidth="3.5"
    pathLength="100"
    strokeDasharray={`${part * 100} 100`}
    transform="rotate(-90 7 7)"
  />
);
const Ring = ({ dashed }: { dashed?: boolean }) => (
  <circle cx="7" cy="7" r="6" {...ring} strokeWidth="1.5" strokeDasharray={dashed ? "1.7 1.44" : undefined} />
);
const Disc = ({ mark }: { mark: string }) => (
  <>
    <circle cx="7" cy="7" r="6.75" fill="currentColor" />
    <path d={mark} fill="none" stroke="var(--panel)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </>
);

/** In the order of STATUSES. */
const GLYPHS: { color: string; glyph: ReactNode }[] = [
  { color: "var(--accent)", glyph: <><Ring /><Pie part={0.75} /></> },
  { color: "var(--warning)", glyph: <><Ring /><Pie part={0.5} /></> },
  { color: "var(--muted)", glyph: <Ring /> },
  { color: "var(--muted)", glyph: <Ring dashed /> },
  { color: "var(--success)", glyph: <Disc mark="M4.2 7.2l2 2 3.7-4.2" /> },
  { color: "var(--muted)", glyph: <Disc mark="M4.9 4.9l4.2 4.2M9.1 4.9L4.9 9.1" /> },
];

export function StatusIcon({ status }: { status: number }) {
  const icon = GLYPHS[status];
  return (
    <svg className="ui-icon" width="14" height="14" viewBox="0 0 14 14" role="img" aria-label={STATUSES[status]} style={{ color: icon?.color }}>
      {icon?.glyph}
    </svg>
  );
}

export function PriorityIcon({ priority }: { priority: number }) {
  const bars = 5 - priority;
  return (
    <svg className="ui-icon" width="14" height="14" viewBox="0 0 14 14" role="img" aria-label={PRIORITIES[priority]} fill="currentColor">
      {priority === 0 && <path d="M1 6.25h3v1.5H1zM5.5 6.25h3v1.5h-3zM10 6.25h3v1.5h-3z" />}
      {priority === 1 && (
        <>
          <rect x="0.5" y="0.5" width="13" height="13" rx="3" fill="var(--danger)" />
          <path d="M6.1 3h1.8l-.25 5h-1.3zM6.1 9.3h1.8v1.8H6.1z" fill="var(--panel)" />
        </>
      )}
      {priority > 1 &&
        [1, 2, 3].map((bar) => (
          <rect
            key={bar}
            x={bar * 4.25 - 3.25}
            y={13 - bar * 3.75}
            width="3"
            height={bar * 3.75}
            rx="0.75"
            fill={bar <= bars ? "var(--text)" : "var(--muted)"}
            opacity={bar <= bars ? 0.8 : 0.35}
          />
        ))}
    </svg>
  );
}

export const LabelChip = ({ label }: { label: Label }) => (
  <span className="ui-label">
    <span className="ui-label-dot" style={{ background: label.color }} />
    <span className="ui-label-name">{label.name}</span>
  </span>
);

/** Text is written as in `useShortcut`, so `mod+k` shows as ⌘K on a Mac. */
export const Kbd = ({ children }: { children: ReactNode }) => (
  <span className="ui-kbd">
    {(typeof children === "string" ? keyLabels(children) : [children]).map((key, i) => (
      <kbd key={i}>{key}</kbd>
    ))}
  </span>
);

export function ProgressBar({ progress, label }: { progress: Progress; label: string }) {
  const { done, started, total } = progress;
  const width = (part: number) => ({ width: `${total ? (part / total) * 100 : 0}%` });
  return (
    <div
      className="ui-progress"
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={total}
      aria-valuenow={done}
      aria-valuetext={`${done} of ${total} done, ${started} started`}
      title={`${done} of ${total} done, ${started} started`}
    >
      <span className="ui-progress-done" style={width(done)} />
      <span className="ui-progress-started" style={width(started)} />
    </div>
  );
}

export const EmptyState = ({ title, children }: { title: string; children?: ReactNode }) => (
  <div className="ui-empty">
    <h2>{title}</h2>
    {children}
  </div>
);

// Days in the data set start at midnight UTC.
const thisYear = new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric", timeZone: "UTC" });
const otherYear = new Intl.DateTimeFormat(undefined, {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});
const yearOf = (at: number) => new Date(at).getUTCFullYear();

export const formatDate = (at: number): string =>
  (yearOf(at) === yearOf(now()) ? thisYear : otherYear).format(at);

export function timeAgo(at: number): string {
  const minutes = Math.floor((now() - at) / 60_000);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m ago`;
  if (minutes < 60 * 24) return `${Math.floor(minutes / 60)}h ago`;
  if (minutes < 60 * 24 * 7) return `${Math.floor(minutes / 60 / 24)}d ago`;
  return formatDate(at);
}

type Lists = ReturnType<SelectorMap["directory"]>;
interface Directory {
  people: Table<Person>;
  teams: Table<Team>;
  projects: Table<Project>;
  labels: Table<Label>;
  lists: Lists;
}

const byId = <T extends { id: number }>(items: T[]): Table<T> =>
  Object.fromEntries(items.map((item) => [item.id, item]));

const NOTHING: Lists = { people: [], teams: [], projects: [], labels: [] };
const directories = new WeakMap<Lists, Directory>();

export function useDirectory(): Directory {
  const lists = useSelect("directory") ?? NOTHING;
  let directory = directories.get(lists);
  if (!directory) {
    directory = {
      people: byId(lists.people),
      teams: byId(lists.teams),
      projects: byId(lists.projects),
      labels: byId(lists.labels),
      lists,
    };
    directories.set(lists, directory);
  }
  return directory;
}
