import { AnyAction, createAction, createSelector } from "@reduxjs/toolkit";
import { createCachedSelector } from "re-reselect";
import { createWorkerSelector, createWorkerThunk } from "../../src";
import {
  Comment,
  createWorkspace,
  Cycle,
  DONE,
  isOpen,
  Issue,
  Label,
  NOW,
  Person,
  Project,
  STATUSES,
  Team,
  Workspace,
} from "./workspace.data";

type Table<T> = Record<number, T>;

interface WorkspaceState {
  /** The last load or sync the store has seen. */
  revision: number;
  people: Table<Person>;
  teams: Table<Team>;
  projects: Table<Project>;
  cycles: Table<Cycle>;
  labels: Table<Label>;
  issues: Table<Issue>;
  commentsByIssue: Table<Comment[]>;
  view: { team: number; query: string; issue: number };
}

type IssuePatch = Pick<Issue, "id"> & Partial<Issue>;

export const seedWorkspace = createAction<number>("workspace/seed");
export const clearWorkspace = createAction<number>("workspace/clear");
const loaded = createAction<{ revision: number; data: Workspace }>("workspace/loaded");
export const synced = createAction<{
  revision: number;
  issues: IssuePatch[];
  comments: Comment[];
}>("workspace/synced");
export const setStatus = createAction<{ id: number; status: number }>("workspace/setStatus");
export const openTeam = createAction<number>("workspace/openTeam");
export const openIssue = createAction<number>("workspace/openIssue");
export const setFilter = createAction<string>("workspace/setFilter");

const empty = (revision: number): WorkspaceState => ({
  revision,
  people: {},
  teams: {},
  projects: {},
  cycles: {},
  labels: {},
  issues: {},
  commentsByIssue: {},
  view: { team: 0, query: "", issue: -1 },
});

function toTable<T extends { id: number }>(rows: T[]) {
  const table: Table<T> = {};
  for (const row of rows) table[row.id] = row;
  return table;
}

function toState(revision: number, data: Workspace): WorkspaceState {
  const commentsByIssue: Table<Comment[]> = {};
  for (const comment of data.comments) {
    (commentsByIssue[comment.issue] ??= []).push(comment);
  }
  return {
    revision,
    people: toTable(data.people),
    teams: toTable(data.teams),
    projects: toTable(data.projects),
    cycles: toTable(data.cycles),
    labels: toTable(data.labels),
    issues: toTable(data.issues),
    commentsByIssue,
    // Someone on the first team with its newest issue open.
    view: { team: 0, query: "", issue: data.issues.filter((i) => i.team === 0).pop()!.id },
  };
}

// Written without Immer, which takes about 70 ms to copy a table of 300,000 issues for one change.
export function workspace(
  state: WorkspaceState = empty(-1),
  action: AnyAction
): WorkspaceState {
  if (seedWorkspace.match(action)) return toState(0, createWorkspace(action.payload));
  if (clearWorkspace.match(action)) return empty(action.payload);
  if (loaded.match(action)) return toState(action.payload.revision, action.payload.data);
  if (synced.match(action)) {
    const issues = { ...state.issues };
    for (const patch of action.payload.issues) {
      issues[patch.id] = { ...issues[patch.id]!, ...patch };
    }
    const commentsByIssue = { ...state.commentsByIssue };
    for (const comment of action.payload.comments) {
      commentsByIssue[comment.issue] = [...(commentsByIssue[comment.issue] ?? []), comment];
    }
    return { ...state, revision: action.payload.revision, issues, commentsByIssue };
  }
  if (setStatus.match(action)) {
    const { id, status } = action.payload;
    const issue = state.issues[id]!;
    const changed = { ...issue, status, updatedAt: issue.updatedAt + 1 };
    return { ...state, issues: { ...state.issues, [id]: changed } };
  }
  if (openTeam.match(action)) {
    return { ...state, view: { ...state.view, team: action.payload, query: "" } };
  }
  if (openIssue.match(action)) {
    return { ...state, view: { ...state.view, issue: action.payload } };
  }
  if (setFilter.match(action)) {
    return { ...state, view: { ...state.view, query: action.payload } };
  }
  return state;
}

type State = { workspace: WorkspaceState };

const loadWorkspace = (revision: number, issues: number) => async (
  dispatch: (action: AnyAction) => unknown
) => {
  // Empties the store first, so every load starts as cold as the first one.
  dispatch(clearWorkspace(-1));
  const get = async <K extends keyof Workspace>(name: K): Promise<Workspace[K]> =>
    (await fetch(`/workspace/${issues}/${name}`)).json();
  const [people, teams, projects, cycles, labels, issueRows, comments] = await Promise.all([
    get("people"),
    get("teams"),
    get("projects"),
    get("cycles"),
    get("labels"),
    get("issues"),
    get("comments"),
  ]);
  const data = { people, teams, projects, cycles, labels, issues: issueRows, comments };
  dispatch(loaded({ revision, data }));
};

export const workspaceThunks = {
  loadWorkspace: createWorkerThunk("loadWorkspace", loadWorkspace),
} as const;

const tables = (state: State) => state.workspace;
const view = (state: State) => state.workspace.view;
const allIssues = createSelector(
  (state: State) => state.workspace.issues,
  (issues) => Object.values(issues)
);

const issuesByTeam = createSelector(allIssues, (issues) => {
  const teams: Table<Issue[]> = {};
  for (const issue of issues) (teams[issue.team] ??= []).push(issue);
  return teams;
});

const workspaceTeams = createSelector(
  (state: State) => tables(state).teams,
  issuesByTeam,
  (teams, issues) =>
    Object.values(teams).map(({ id, name }) => ({
      id,
      name,
      open: (issues[id] ?? []).reduce((n, issue) => n + Number(isOpen(issue)), 0),
    }))
);

/** The team's issues, or with a filter every matching issue in the workspace, by status. */
const issueGroups = createSelector(
  allIssues,
  issuesByTeam,
  (state: State) => view(state).team,
  (state: State) => view(state).query,
  (all, byTeam, team, query) => {
    const words = query.toLowerCase().split(" ").filter(Boolean);
    const groups = STATUSES.map((): Issue[] => []);
    for (const issue of words.length ? all : byTeam[team] ?? []) {
      const title = issue.title.toLowerCase();
      if (words.every((word) => title.includes(word))) groups[issue.status]!.push(issue);
    }
    return groups;
  }
);

const ROWS = 40;
const byImportance = (a: Issue, b: Issue) =>
  a.priority - b.priority || b.updatedAt - a.updatedAt || a.id - b.id;

const issueList = createSelector(
  issueGroups,
  (state: State) => tables(state).teams[view(state).team]?.name,
  (state: State) => view(state).query,
  (_: State, first: number) => first,
  (groups, team, query, first) => {
    // Only groups in the window are sorted, since most issues sit in Done, far off screen.
    const ids: number[] = [];
    let start = 0;
    for (const group of groups) {
      const from = Math.max(0, first - start);
      const to = first + ROWS - start;
      if (from < group.length && to > 0) {
        const sorted = [...group].sort(byImportance).slice(from, to);
        ids.push(...sorted.map((issue) => issue.id));
      }
      start += group.length;
    }
    return { team, query, first, total: start, counts: groups.map((g) => g.length), ids };
  }
);

const issueRow = createCachedSelector(
  (state: State, id: number) => tables(state).issues[id],
  (state: State) => tables(state).people,
  (state: State) => tables(state).projects,
  (state: State) => tables(state).labels,
  // Null once the issue is gone, which happens while the workspace reloads.
  (issue, people, projects, labels) =>
    issue
      ? {
          id: issue.id,
          title: issue.title,
          status: STATUSES[issue.status]!,
          priority: issue.priority,
          assignee: issue.assignee === null ? "Unassigned" : people[issue.assignee]!.name,
          project: issue.project === null ? "" : projects[issue.project]!.name,
          labels: issue.labels.map((id) => labels[id]!.name),
        }
      : null
)((_, id) => id);

const issueDetail = createSelector(
  (state: State) => tables(state).issues[view(state).issue],
  (state: State) => tables(state).issues,
  issuesByTeam,
  (state: State) => tables(state).people,
  (state: State) => tables(state).projects,
  (state: State) => tables(state).cycles,
  (issue, issues, byTeam, people, projects, cycles) => {
    if (!issue) return null;
    const brief = ({ id, title, status }: Issue) => ({ id, title, status: STATUSES[status]! });
    const { id, title, status, points, creator, assignee, project, cycle } = issue;
    return {
      id,
      title,
      status,
      points,
      creator: people[creator]!.name,
      assignee: assignee === null ? "Unassigned" : people[assignee]!.name,
      project: project === null ? "" : projects[project]!.name,
      cycle: cycle === null ? "" : cycles[cycle]!.name,
      parent: issue.parent === null ? null : brief(issues[issue.parent]!),
      blockedBy: issue.blockedBy === null ? null : brief(issues[issue.blockedBy]!),
      children: byTeam[issue.team]!.filter((i) => i.parent === id).map(brief),
      updated: new Date(issue.updatedAt).toISOString(),
    };
  }
);

const issueComments = createSelector(
  (state: State) => tables(state).commentsByIssue[view(state).issue],
  (state: State) => tables(state).people,
  (comments = [], people) =>
    comments.map(({ id, author, body }) => ({ id, author: people[author]!.name, body }))
);

const cycleProgress = createSelector(
  issuesByTeam,
  (state: State) => tables(state).cycles,
  (state: State) => view(state).team,
  (byTeam, cycles, team) => {
    const current = Object.values(cycles).find((c) => c.team === team && c.end >= NOW);
    if (!current) return null;
    let done = 0;
    let total = 0;
    for (const { cycle, status, points } of byTeam[team] ?? []) {
      if (cycle !== current.id || status > DONE) continue;
      total += points;
      if (status === DONE) done += points;
    }
    return { name: current.name, done, total };
  }
);

export const workspaceSelectors = {
  workspaceRevision: createWorkerSelector(
    "workspaceRevision",
    (state: State) => state.workspace.revision
  ),
  workspaceTeams: createWorkerSelector("workspaceTeams", workspaceTeams),
  issueList: createWorkerSelector("issueList", (state: State, first: number) =>
    issueList(state, first)
  ),
  issueRow: createWorkerSelector("issueRow", (state: State, id: number) => issueRow(state, id)),
  issueDetail: createWorkerSelector("issueDetail", issueDetail),
  issueComments: createWorkerSelector("issueComments", issueComments),
  cycleProgress: createWorkerSelector("cycleProgress", cycleProgress),
} as const;
