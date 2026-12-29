import React, { ReactNode, useState } from "react";
import "./pages.css";
import { Progress, Scope, viewOf, ViewSpec } from "../contract";
import { TeamPicker } from "../issue/pickers";
import { ProgressBar } from "../ui/primitives";

export const PageHead = ({ title, children }: { title: string; children?: ReactNode }) => (
  <header className="pages-head">
    <h1>{title}</h1>
    {children}
  </header>
);

/** A summary above its issues. */
export const Embedded = (props: {
  title: string;
  actions: ReactNode;
  summary: ReactNode;
  children: ReactNode;
}) => (
  <div className="pages-embedded">
    <PageHead title={props.title}>{props.actions}</PageHead>
    <div className="pages-summary">{props.summary}</div>
    <div className="pages-issues">{props.children}</div>
  </div>
);

export const TeamFilter = (props: { team: number | null; onChange(team: number | null): void }) => (
  <TeamPicker<number | null>
    value={props.team}
    none={{ value: null, label: "All teams" }}
    onChange={props.onChange}
  />
);

export const percent = ({ done, total }: Progress) => (total ? Math.round((done / total) * 100) : 0);

export const ProgressCell = ({ progress, label }: { progress: Progress; label: string }) => (
  <span className="pages-progress">
    <ProgressBar progress={progress} label={label} />
    <span>{percent(progress)}%</span>
  </span>
);

/** Kept when the page goes away, as when an issue in the list is opened. */
const views = new Map<string, ViewSpec>();

export function useView(scope: Extract<Scope, { id: number }>) {
  const key = `${scope.type} ${scope.id}`;
  const [view, setView] = useState(() => views.get(key) ?? viewOf(scope));
  return [
    view,
    (next: ViewSpec) => {
      views.set(key, next);
      setView(next);
    },
  ] as const;
}
