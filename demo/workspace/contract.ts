// The types, actions, and selector signatures every part of the demo shares.
// Imported by the page and the worker, so nothing here may touch the DOM.
import { AnyAction, createAction } from "@reduxjs/toolkit";
import type {
  Comment,
  Cycle,
  Issue as SeedIssue,
  Label as SeedLabel,
  Person as SeedPerson,
  Project as SeedProject,
  Team as SeedTeam,
} from "../../bench/apps/workspace.data";
import { NOW } from "../../bench/apps/workspace.data";

export { DONE, NOW, STATUSES } from "../../bench/apps/workspace.data";
export type { Comment, Cycle };

export const PRIORITIES = ["No priority", "Urgent", "High", "Medium", "Low"];
export const SIZES = [10_000, 50_000, 300_000];
/** The signed-in person. There is no authentication. */
export const ME = 0;

// The data set ends at NOW, so the demo's clock starts there and runs in real time.
const opened = Date.now();
/** Page only: reducers and selectors take times from action payloads and params. */
export const now = () => NOW + Date.now() - opened;

export type Table<T> = Record<number, T>;

export interface Issue extends SeedIssue {
  /** Counts up within the team, as in ENG-42. */
  number: number;
  description: string;
  dueDate: number | null;
  completedAt: number | null;
}
export interface Team extends SeedTeam {
  /** The prefix of its issues, such as ENG. */
  key: string;
  color: string;
}
export interface Person extends SeedPerson {
  color: string;
}
export interface Label extends SeedLabel {
  color: string;
}
export interface Project extends SeedProject {
  color: string;
  description: string;
  targetDate: number | null;
}

export type IssueField =
  | "title"
  | "description"
  | "status"
  | "priority"
  | "points"
  | "assignee"
  | "project"
  | "cycle"
  | "labels"
  | "parent"
  | "blockedBy"
  | "dueDate";
export type IssueChanges = Partial<Pick<Issue, IssueField>>;

export interface Activity {
  id: string;
  issue: number;
  actor: number;
  at: number;
  field: IssueField | "created";
  from: unknown;
  to: unknown;
}

export interface Notification {
  id: string;
  issue: number;
  actor: number;
  at: number;
  kind: "assigned" | "comment" | "status";
  read: boolean;
}

export type GroupBy = "status" | "priority" | "assignee" | "project" | "cycle" | "label" | "none";
export type OrderBy = "priority" | "updated" | "created" | "due" | "points" | "title";

export type Scope =
  | { type: "all" }
  | { type: "team"; id: number }
  | { type: "assigned"; id: number }
  | { type: "created"; id: number }
  | { type: "project"; id: number }
  | { type: "cycle"; id: number };

/** An empty or missing list does not filter. Values in one list are alternatives. */
export interface Filters {
  status?: number[];
  priority?: number[];
  /** Null is unassigned. */
  assignee?: (number | null)[];
  project?: (number | null)[];
  label?: number[];
}

/** What a list or board shows. Lives in the URL, and is a selector param. */
export interface ViewSpec {
  scope: Scope;
  layout: "list" | "board";
  /** Every word must be in the title or identifier. */
  query: string;
  filters: Filters;
  groupBy: GroupBy;
  orderBy: OrderBy;
  /** Keys of collapsed groups. */
  collapsed: string[];
}

export const viewOf = (scope: Scope, changes: Partial<ViewSpec> = {}): ViewSpec => ({
  scope,
  layout: "list",
  query: "",
  filters: {},
  groupBy: "status",
  orderBy: "priority",
  collapsed: [],
  ...changes,
});

export interface SavedView {
  id: string;
  name: string;
  view: ViewSpec;
}
export interface Favorite {
  kind: "team" | "project" | "view" | "issue";
  id: number | string;
}

export interface Seed {
  size: number;
  people: Person[];
  teams: Team[];
  projects: Project[];
  cycles: Cycle[];
  labels: Label[];
  issues: Issue[];
  comments: Comment[];
  notifications: Notification[];
}

export interface WorkspaceState {
  phase: "empty" | "loading" | "ready";
  size: number;
  /** How many actions sent by the page since the last load this state includes. */
  revision: number;
  people: Table<Person>;
  teams: Table<Team>;
  projects: Table<Project>;
  cycles: Table<Cycle>;
  labels: Table<Label>;
  issues: Table<Issue>;
  commentsByIssue: Table<Comment[]>;
  commentCount: number;
  /** Changes made since the load. Older history is not in the data set. */
  activityByIssue: Table<Activity[]>;
  /** Newest first. */
  notifications: Notification[];
  savedViews: SavedView[];
  favorites: Favorite[];
  /** The user's own changes, newest last: what each issue was before. Null did not exist. */
  undo: { label: string; before: { id: number; issue: Issue | null }[] }[];
}
export interface RootState {
  workspace: WorkspaceState;
}

export type NewIssue = Pick<Issue, "id" | "title" | "team"> & IssueChanges;

// Sent by the runtime and its loadWorkspace thunk. These do not count towards `revision`.
export const loading = createAction<{ size: number }>("workspace/loading");
/** Resets everything, with a revision of 0. */
export const loaded = createAction<Seed>("workspace/loaded");
/** Applies actions the previous store had seen, in one update, and sets the revision. */
export const replayed = createAction<{ actions: AnyAction[]; revision: number }>(
  "workspace/replayed"
);

// Sent by the page. Each adds 1 to `revision`, even if it changes nothing else.
export const issueCreated = createAction<{ issue: NewIssue; at: number; actor: number }>(
  "workspace/issueCreated"
);
export const issuesChanged = createAction<{
  ids: number[];
  changes: IssueChanges;
  at: number;
  actor: number;
}>("workspace/issuesChanged");
export const issuesDeleted = createAction<{ ids: number[] }>("workspace/issuesDeleted");
export const commentAdded = createAction<Comment>("workspace/commentAdded");
export const undone = createAction("workspace/undone");
export const notificationsRead = createAction<{ ids: string[] | "all"; read: boolean }>(
  "workspace/notificationsRead"
);
export const viewSaved = createAction<SavedView>("workspace/viewSaved");
export const viewDeleted = createAction<string>("workspace/viewDeleted");
export const favoriteToggled = createAction<Favorite>("workspace/favoriteToggled");
export const projectCreated = createAction<Project>("workspace/projectCreated");
/** Changes from teammates. They cannot be undone, and patches to missing issues are ignored. */
export const synced = createAction<{
  issues: { id: number; changes: IssueChanges; actor: number; at: number }[];
  created: { issue: NewIssue; actor: number; at: number }[];
  comments: Comment[];
}>("workspace/synced");

// What the selectors return: plain data, no larger than what the screen shows.

export interface IssueRef {
  id: number;
  /** Such as ENG-42. */
  key: string;
  title: string;
  status: number;
}
export interface IssueRow extends IssueRef {
  priority: number;
  points: number;
  assignee: number | null;
  project: number | null;
  labels: number[];
  dueDate: number | null;
  createdAt: number;
  updatedAt: number;
  subIssues: { done: number; total: number } | null;
  blocked: boolean;
}
export interface IssueDetail extends Issue {
  key: string;
  parentRef: IssueRef | null;
  blockedByRef: IssueRef | null;
  blocks: IssueRef[];
  children: IssueRef[];
}
export interface Group {
  /** Status, person, and other ids as text, or "none". */
  key: string;
  name: string;
  count: number;
}
export type ListItem = { kind: "group"; group: Group } | { kind: "issue"; id: number };
export interface IssueList {
  /** Issues that match, collapsed or not. */
  total: number;
  /** Rows in the whole list: group headers, and issues that are not collapsed. */
  length: number;
  /** Position of `items[0]` in the whole list. */
  first: number;
  items: ListItem[];
}
export interface BoardColumn extends Group {
  /** The first issues only, `count` has them all. */
  ids: number[];
}
export interface Progress {
  done: number;
  total: number;
  /** In progress or in review. */
  started: number;
}
export interface ProjectSummary extends Project {
  progress: Progress;
}
export interface CycleSummary extends Cycle {
  state: "past" | "current" | "upcoming";
  /** In points. */
  progress: Progress;
}
export interface CycleDetail extends CycleSummary {
  /** One per day so far, in points. */
  burnup: { at: number; scope: number; done: number }[];
}
export interface Insights {
  open: number;
  /** Over the last 12 weeks, oldest first. */
  weekly: { at: number; created: number; completed: number }[];
  byStatus: Group[];
  byPriority: Group[];
  /** The ten people with the most open issues. */
  byAssignee: Group[];
  /** Median days from created to done, over the last 12 weeks. */
  cycleDays: number;
}
export type TimelineEntry =
  | ({ kind: "comment" } & Comment)
  | ({ kind: "activity" } & Activity);

/** Every selector by name. Time dependent ones use the end of the data set, `NOW`. */
export interface SelectorMap {
  status(state: RootState): {
    phase: WorkspaceState["phase"];
    size: number;
    issues: number;
    comments: number;
  };
  revision(state: RootState): number;
  /** Everything but issues, for names, colors, and pickers. Only changes with those tables. */
  directory(state: RootState): {
    people: Person[];
    teams: Team[];
    projects: Project[];
    labels: Label[];
  };
  sidebar(state: RootState): {
    /** Open issues per team id. */
    open: Table<number>;
    unread: number;
    assigned: number;
    savedViews: SavedView[];
    favorites: (Favorite & { name: string })[];
    /** What undo would revert, or null. */
    undo: string | null;
  };
  issueList(state: RootState, view: ViewSpec, first: number, count: number): IssueList;
  /** Every issue in list order, for selecting a range or all. At most 1,000. */
  issueIds(state: RootState, view: ViewSpec): number[];
  board(state: RootState, view: ViewSpec, perColumn: number): BoardColumn[];
  /** Null when there is no such issue. */
  issueRow(state: RootState, id: number): IssueRow | null;
  issueDetail(state: RootState, id: number): IssueDetail | null;
  /** Oldest first. */
  timeline(state: RootState, id: number): TimelineEntry[];
  /** Best matches by identifier or title, open issues first. */
  search(state: RootState, query: string, limit: number): IssueRef[];
  /** Null for every team. */
  projects(state: RootState, team: number | null): ProjectSummary[];
  project(state: RootState, id: number): ProjectSummary | null;
  cycles(state: RootState, team: number): CycleSummary[];
  cycle(state: RootState, id: number): CycleDetail | null;
  inbox(state: RootState): (Notification & { ref: IssueRef | null })[];
  /** Null for every team. */
  insights(state: RootState, team: number | null): Insights;
}
