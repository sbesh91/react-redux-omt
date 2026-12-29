import React, { memo, useLayoutEffect, useRef, useState } from "react";
import { dispatch, useSelect } from "./connect";
import { text, type } from "./dom";
import { NOW, STATUSES, TEAMS } from "./workspace.data";
import {
  openIssue,
  openTeam,
  setFilter,
  setStatus,
  synced,
  workspaceThunks,
} from "./workspace.state";

const ROW = 32;
const QUERY = "checkout timeout";
const queryAt = (tick: number) => QUERY.slice(0, 1 + (tick % QUERY.length));

const TeamLink = memo(({ id, name, open }: { id: number; name: string; open: number }) => (
  <li>
    <button id={`team-${id}`} onClick={() => dispatch(openTeam(id))}>
      {name} <span>{open}</span>
    </button>
  </li>
));

function Sidebar() {
  const teams = useSelect("workspaceTeams") ?? [];
  return (
    <ul id="teams">
      {teams.map((team) => (
        <TeamLink key={team.id} {...team} />
      ))}
    </ul>
  );
}

function CycleProgress() {
  const cycle = useSelect("cycleProgress");
  if (!cycle) return null;
  return (
    <p>
      {cycle.name}: {cycle.done} of {cycle.total} points
      <progress value={cycle.done} max={cycle.total} />
    </p>
  );
}

function Filter() {
  const [value, setValue] = useState("");
  return (
    <input
      id="filter"
      value={value}
      onChange={(e) => {
        setValue(e.target.value);
        dispatch(setFilter(e.target.value));
      }}
    />
  );
}

const IssueRow = memo(({ id, top }: { id: number; top: number }) => {
  const issue = useSelect("issueRow", id);
  return (
    <li data-id={id} style={{ position: "absolute", top, height: ROW }}>
      {issue && (
        <button onClick={() => dispatch(openIssue(id))}>
          <span>P{issue.priority}</span> <span>{issue.status}</span> <b>{issue.title}</b>{" "}
          {issue.labels.map((label) => (
            <i key={label}>{label}</i>
          ))}{" "}
          <span>{issue.project}</span> <span>{issue.assignee}</span>
        </button>
      )}
    </li>
  );
});

function IssueList() {
  const viewport = useRef<HTMLDivElement>(null);
  const [first, setFirst] = useState(0);
  const list = useSelect("issueList", first);
  useLayoutEffect(() => {
    if (viewport.current) viewport.current.scrollTop = 0;
  }, [list?.team, list?.query]);
  if (!list) return null;
  return (
    <section>
      <h2>
        <span id="open-team">{list.team}</span> {list.total} issues{" "}
        <span id="shown">{list.query}</span>
      </h2>
      <p>{STATUSES.map((status, i) => `${status} ${list.counts[i]}`).join(", ")}</p>
      <div
        ref={viewport}
        style={{ height: ROW * 30, overflow: "auto", position: "relative" }}
        onScroll={(e) => setFirst(Math.floor(e.currentTarget.scrollTop / ROW))}
      >
        <ul id="issues" style={{ height: list.total * ROW }}>
          {list.ids.map((id, i) => (
            <IssueRow key={id} id={id} top={(list.first + i) * ROW} />
          ))}
        </ul>
      </div>
    </section>
  );
}

const CommentItem = memo(({ author, body }: { author: string; body: string }) => (
  <li>
    <b>{author}</b> {body}
  </li>
));

function Comments() {
  const comments = useSelect("issueComments") ?? [];
  return (
    <ul>
      {comments.map((comment) => (
        <CommentItem key={comment.id} author={comment.author} body={comment.body} />
      ))}
    </ul>
  );
}

function IssueDetail() {
  const issue = useSelect("issueDetail");
  if (!issue) return null;
  return (
    <article id="detail" data-id={issue.id}>
      <h2>{issue.title}</h2>
      <p>
        <span id="status">{STATUSES[issue.status]}</span>, {issue.points} points, {issue.project}{" "}
        {issue.cycle}
      </p>
      <p>
        {issue.assignee}, created by {issue.creator}, updated {issue.updated}
      </p>
      {STATUSES.map((name, status) => (
        <button
          key={name}
          id={`status-${status}`}
          onClick={() => dispatch(setStatus({ id: issue.id, status }))}
        >
          {name}
        </button>
      ))}
      {issue.parent && <p>Part of {issue.parent.title}</p>}
      {issue.blockedBy && (
        <p>
          Blocked by {issue.blockedBy.title} ({issue.blockedBy.status})
        </p>
      )}
      <ul>
        {issue.children.map((child) => (
          <li key={child.id}>
            {child.title} ({child.status})
          </li>
        ))}
      </ul>
      <Comments />
    </article>
  );
}

function App() {
  const revision = useSelect("workspaceRevision");
  return (
    <>
      <p id="revision">{revision}</p>
      <Sidebar />
      <Filter />
      <CycleProgress />
      <IssueList />
      <IssueDetail />
    </>
  );
}

const click = (id: string) => document.getElementById(id)!.click();
const openId = () => Number(document.getElementById("detail")?.dataset.id ?? -1);

/** Every row on screen has its issue, and the detail panel has its own. */
const filled = () =>
  openId() >= 0 &&
  !!document.querySelector("#issues li") &&
  !document.querySelector("#issues li:empty");

export const firstLoad = (issues: number) => ({
  App,
  step: (tick: number) => dispatch(workspaceThunks.loadWorkspace(tick, issues)),
  // Before the first load there is only an empty workspace to show.
  done: (tick: number) => text("revision") === String(tick) && (!tick || filled()),
});

/** Issues changed by teammates are recent ones, from the last two months or so. */
const RECENT = 15_000;

export const liveSync = (issues: number) => ({
  App,
  step: (tick: number) =>
    dispatch(
      synced({
        revision: tick,
        issues: Array.from({ length: 8 }, (_, i) => ({
          id: issues - 1 - ((tick * 37 + i * 1_009) % RECENT),
          status: (tick + i) % 5,
          priority: 1 + ((tick + i) % 4),
          updatedAt: NOW + tick,
        })),
        // One of them lands on the issue that is open.
        comments: Array.from({ length: 3 }, (_, i) => ({
          id: issues * 2 + tick * 3 + i,
          issue: i ? issues - 1 - ((tick * 41 + i) % RECENT) : openId(),
          author: (tick * 13 + i) % 1_000,
          body: `Update ${tick}: pushed a new commit for review.`,
          createdAt: NOW + tick,
        })),
      })
    ),
  done: (tick: number) => Number(text("revision") || -1) >= tick && filled(),
});

export const filterIssues = {
  App,
  step: (tick: number) => type("filter", queryAt(tick)),
  done: (tick: number) => text("shown") === (tick ? queryAt(tick) : "") && filled(),
};

export const switchTeam = {
  App,
  step: (tick: number) => click(`team-${tick % TEAMS}`),
  done: (tick: number) => text("open-team") === `Team ${tick % TEAMS}` && filled(),
};

let clicked = -1;
export const openIssues = {
  App,
  step: (tick: number) => {
    const row = document.querySelectorAll<HTMLElement>("#issues li")[tick % 30]!;
    clicked = Number(row.dataset.id);
    row.querySelector("button")!.click();
  },
  done: (tick: number) => filled() && (!tick || openId() === clicked),
};

const statusAt = (tick: number) => tick % 5;
export const changeStatus = {
  App,
  step: (tick: number) => click(`status-${statusAt(tick)}`),
  done: (tick: number) => filled() && (!tick || text("status") === STATUSES[statusAt(tick)]),
};
