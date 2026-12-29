import React from "react";
import { CycleSummary } from "../contract";
import { TeamPicker } from "../issue/pickers";
import { CopyLink } from "../issue/shared";
import { IssuesView } from "../list/IssuesView";
import { useSelect } from "../runtime";
import { EmptyState, formatDate, useDirectory } from "../ui/primitives";
import { href, navigate } from "../ui/route";
import { LineChart } from "./charts";
import { Embedded, PageHead, ProgressCell, useView } from "./shared";

const DAY = 86_400_000;
const STATES = ["current", "upcoming", "past"] as const;
const TITLES = { current: "Current", upcoming: "Upcoming", past: "Past" };

/** The end is the moment the next cycle starts, so the last day is the one before. */
const dates = ({ start, end }: CycleSummary) => `${formatDate(start)} to ${formatDate(end - DAY)}`;
const points = ({ progress }: CycleSummary) => `${progress.done} of ${progress.total} points`;

export const CyclesPage = ({ team }: { team: number }) => <Cycles key={team} team={team} />;

function Cycles({ team }: { team: number }) {
  const cycles = useSelect("cycles", team);
  const inState = (state: CycleSummary["state"]) => {
    const found = (cycles ?? []).filter((cycle) => cycle.state === state);
    return state === "past" ? found.reverse() : found;
  };
  return (
    <div className="pages-page">
      <PageHead title="Cycles">
        <TeamPicker value={team} onChange={(next) => navigate({ page: "cycles", team: next })} />
      </PageHead>
      {!cycles && <p className="pages-note">Loading cycles</p>}
      {cycles && !cycles.length && <EmptyState title="This team has no cycles" />}
      {STATES.map((state) => {
        const found = inState(state);
        if (!found.length) return null;
        return (
          <section key={state} aria-labelledby={`pages-${state}`}>
            <h2 className="pages-group" id={`pages-${state}`}>
              {TITLES[state]} <span className="pages-muted">{found.length}</span>
            </h2>
            <ul className="pages-cycles">
              {found.map((cycle) => (
                <li key={cycle.id}>
                  <a href={href({ page: "cycle", id: cycle.id })}>
                    <b>{cycle.name}</b>
                    <span className="pages-muted">{dates(cycle)}</span>
                    <span className="pages-muted pages-number">{points(cycle)}</span>
                    <ProgressCell progress={cycle.progress} label={`${cycle.name} progress`} />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}

export const CyclePage = ({ id }: { id: number }) => <Cycle key={id} id={id} />;

function Cycle({ id }: { id: number }) {
  const cycle = useSelect("cycle", id);
  const phase = useSelect("status")?.phase;
  const { teams } = useDirectory();
  const [view, setView] = useView({ type: "cycle", id });
  if (cycle === undefined || (!cycle && phase !== "ready")) {
    return <p className="pages-note">Loading cycle</p>;
  }
  if (!cycle) {
    return (
      <EmptyState title="Cycle not found">
        <a href={href({ page: "inbox" })}>Go to the inbox</a>
      </EmptyState>
    );
  }
  const { name, start, end, team, burnup, progress, state } = cycle;
  const days = Array.from({ length: Math.round((end - start) / DAY) }, (_, i) =>
    formatDate(start + i * DAY)
  );
  return (
    <Embedded
      title={`${teams[team]?.name ?? ""} ${name}`}
      actions={<CopyLink route={{ page: "cycle", id }} />}
      summary={
        <>
          <div className="pages-summary-row">
            <a href={href({ page: "cycles", team })}>All cycles</a>
            <span>{dates(cycle)}</span>
            <span className="pages-badge">{TITLES[state]}</span>
            <ProgressCell progress={progress} label={`${name} progress`} />
            <span className="pages-muted">
              {points(cycle)} done, {progress.started} started
            </span>
          </div>
          {burnup.length > 0 ? (
            <LineChart
              title="Points by day"
              labels={days}
              series={[
                { name: "Scope", values: burnup.map((day) => day.scope) },
                { name: "Done", values: burnup.map((day) => day.done) },
              ]}
            />
          ) : (
            <p className="pages-muted">The chart starts with the cycle, on {formatDate(start)}.</p>
          )}
        </>
      }
    >
      <IssuesView view={view} onChange={setView} title="Issues" />
    </Embedded>
  );
}
