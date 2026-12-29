import type { AnyAction } from "@reduxjs/toolkit";
import {
  Activity,
  Comment,
  commentAdded,
  DONE,
  Favorite,
  favoriteToggled,
  Issue,
  IssueChanges,
  issueCreated,
  IssueField,
  issuesChanged,
  issuesDeleted,
  loaded,
  loading,
  ME,
  NewIssue,
  Notification,
  notificationsRead,
  projectCreated,
  replayed,
  Seed,
  synced,
  Table,
  undone,
  viewDeleted,
  viewSaved,
  WorkspaceState,
} from "../contract";

const MAX_UNDO = 50;
const MAX_NOTIFICATIONS = 200;
const TODO = 2;

const FIELD_NAMES: Record<IssueField, string> = {
  title: "title",
  description: "description",
  status: "status",
  priority: "priority",
  points: "estimate",
  assignee: "assignee",
  project: "project",
  cycle: "cycle",
  labels: "labels",
  parent: "parent",
  blockedBy: "blocker",
  dueDate: "due date",
};
const FIELDS = Object.keys(FIELD_NAMES) as IssueField[];

/** What left the store along with deleted issues. */
interface Removed {
  comments: Table<Comment[]>;
  activity: Table<Activity[]>;
  notifications: Notification[];
  favorites: { index: number; favorite: Favorite }[];
}
interface UndoStep {
  label: string;
  before: { id: number; issue: Issue | null }[];
  /** The activity it added: ids from the first up to, not including, the second. */
  activity: [number, number];
  removed: Removed;
}
/** Only this file knows about the extra fields. */
interface State extends WorkspaceState {
  undo: UndoStep[];
  /** The highest issue number each team has given out. */
  numbers: Table<number>;
  /** For activity and notifications. */
  nextId: number;
}

const empty: State = {
  phase: "empty",
  size: 0,
  revision: 0,
  people: {},
  teams: {},
  projects: {},
  cycles: {},
  labels: {},
  issues: {},
  commentsByIssue: {},
  commentCount: 0,
  activityByIssue: {},
  notifications: [],
  savedViews: [],
  favorites: [],
  undo: [],
  numbers: {},
  nextId: 0,
};

function toTable<T extends { id: number }>(rows: T[]) {
  const table: Table<T> = {};
  for (const row of rows) table[row.id] = row;
  return table;
}

function fromSeed(seed: Seed): State {
  const commentsByIssue: Table<Comment[]> = {};
  for (const comment of seed.comments) (commentsByIssue[comment.issue] ??= []).push(comment);
  const numbers: Table<number> = {};
  for (const { team, number } of seed.issues) numbers[team] = Math.max(numbers[team] ?? 0, number);
  const team = seed.people[ME]?.team;
  const project = seed.projects.find((p) => p.team === team);
  const favorites: Favorite[] = [];
  if (team !== undefined) favorites.push({ kind: "team", id: team });
  if (project) favorites.push({ kind: "project", id: project.id });
  return {
    ...empty,
    phase: "ready",
    size: seed.size,
    people: toTable(seed.people),
    teams: toTable(seed.teams),
    projects: toTable(seed.projects),
    cycles: toTable(seed.cycles),
    labels: toTable(seed.labels),
    issues: toTable(seed.issues),
    commentsByIssue,
    commentCount: seed.comments.length,
    notifications: seed.notifications,
    favorites,
    numbers,
  };
}

type TableName = "issues" | "commentsByIssue" | "activityByIssue";

// One spread per table: V8 stops optimizing a spread that sees many shapes of object,
// and then copying the issues takes 50 times longer.
const copies: { [K in TableName]: (table: State[K]) => State[K] } = {
  issues: (table) => ({ ...table }),
  commentsByIssue: (table) => ({ ...table }),
  activityByIssue: (table) => ({ ...table }),
};

/** A state being changed. Its large tables are copied before their first change, once per batch. */
class Draft {
  state: State;
  private copied = new Set<TableName>();
  private referrers: Map<number, number[]> | undefined;

  constructor(state: WorkspaceState) {
    this.state = { ...(state as State) };
  }

  own<K extends TableName>(name: K): State[K] {
    if (!this.copied.has(name)) {
      this.copied.add(name);
      this.state[name] = copies[name](this.state[name]);
    }
    return this.state[name];
  }

  put(issue: Issue) {
    this.own("issues")[issue.id] = issue;
    if (this.referrers) this.refer(this.referrers, issue);
  }

  /** Issues with one of these as their parent or blocker. */
  referring(ids: number[]) {
    // Built once per batch, so many deletions do not each scan every issue.
    if (!this.referrers) {
      this.referrers = new Map();
      const { issues } = this.state;
      for (const id in issues) this.refer(this.referrers, issues[id]!);
    }
    const found = new Set<number>();
    for (const id of ids) {
      for (const from of this.referrers.get(id) ?? []) {
        // The index only grows, so the reference may be gone by now.
        const issue = this.state.issues[from];
        if (issue && (issue.parent === id || issue.blockedBy === id)) found.add(from);
      }
    }
    return [...found];
  }

  private refer(referrers: Map<number, number[]>, { id, parent, blockedBy }: Issue) {
    for (const to of [parent, blockedBy]) {
      if (to === null) continue;
      const from = referrers.get(to);
      if (from) from.push(id);
      else referrers.set(to, [id]);
    }
  }
}

const isSame = (a: unknown, b: unknown) =>
  a === b ||
  (Array.isArray(a) && Array.isArray(b) && a.length === b.length && a.every((x, i) => x === b[i]));

/** Whether `parent` is the issue itself or one of its descendants. */
function isCycle(issues: Table<Issue>, id: number, parent: number | null) {
  while (parent !== null && parent !== id) parent = issues[parent]?.parent ?? null;
  return parent === id;
}

function isAllowed({ state }: Draft, { id, team }: Issue, field: IssueField, value: unknown) {
  if (value === undefined) return false;
  if (value === null) return true;
  const other = value as number;
  if (field === "parent") return other in state.issues && !isCycle(state.issues, id, other);
  if (field === "blockedBy") return other in state.issues && other !== id;
  // A bulk change can include issues of other teams, and cycles belong to one.
  if (field === "cycle") return state.cycles[other]?.team === team;
  return true;
}

function addActivity(draft: Draft, entry: Omit<Activity, "id">) {
  const table = draft.own("activityByIssue");
  const activity = { id: String(draft.state.nextId++), ...entry };
  table[entry.issue] = [...(table[entry.issue] ?? []), activity];
}

/** Returns what the issue was, or null if nothing changed. */
function change(draft: Draft, id: number, changes: IssueChanges, actor: number, at: number) {
  const before = draft.state.issues[id];
  if (!before) return null;
  const fields = FIELDS.filter(
    (field) =>
      field in changes &&
      !isSame(before[field], changes[field]) &&
      isAllowed(draft, before, field, changes[field])
  );
  if (!fields.length) return null;
  const issue: Issue = { ...before, updatedAt: at };
  for (const field of fields) {
    Object.assign(issue, { [field]: changes[field] });
    addActivity(draft, { issue: id, actor, at, field, from: before[field], to: changes[field] });
  }
  if (issue.status !== before.status) issue.completedAt = issue.status === DONE ? at : null;
  draft.put(issue);
  return before;
}

/** Returns the new issue, or null if it could not be created. */
function create(draft: Draft, { id, team, title, ...rest }: NewIssue, actor: number, at: number) {
  const { state } = draft;
  if (id in state.issues || !(team in state.teams)) return null;
  const number = (state.numbers[team] ?? 0) + 1;
  state.numbers = { ...state.numbers, [team]: number };
  const status = rest.status ?? TODO;
  const issue: Issue = {
    id,
    title,
    team,
    status,
    priority: rest.priority ?? 0,
    points: rest.points ?? 0,
    creator: actor,
    assignee: rest.assignee ?? null,
    project: rest.project ?? null,
    cycle: null,
    labels: rest.labels ?? [],
    parent: null,
    blockedBy: null,
    createdAt: at,
    updatedAt: at,
    number,
    description: rest.description ?? "",
    dueDate: rest.dueDate ?? null,
    completedAt: status === DONE ? at : null,
  };
  for (const field of ["cycle", "parent", "blockedBy"] as const) {
    if (isAllowed(draft, issue, field, rest[field])) issue[field] = rest[field]!;
  }
  draft.put(issue);
  addActivity(draft, { issue: id, actor, at, field: "created", from: null, to: null });
  return issue;
}

/** Removes issues that exist, and everything that refers to them. */
function remove(draft: Draft, ids: number[]) {
  const { state } = draft;
  const before: UndoStep["before"] = [];
  const removed: Removed = { comments: {}, activity: {}, notifications: [], favorites: [] };
  if (!ids.length) return { before, removed };

  const gone = new Set(ids);
  for (const id of draft.referring(ids)) {
    if (gone.has(id)) continue;
    const issue = state.issues[id]!;
    before.push({ id, issue });
    draft.put({
      ...issue,
      parent: issue.parent !== null && gone.has(issue.parent) ? null : issue.parent,
      blockedBy: issue.blockedBy !== null && gone.has(issue.blockedBy) ? null : issue.blockedBy,
    });
  }
  for (const id of gone) {
    before.push({ id, issue: state.issues[id]! });
    delete draft.own("issues")[id];
    const comments = state.commentsByIssue[id];
    if (comments) {
      removed.comments[id] = comments;
      state.commentCount -= comments.length;
      delete draft.own("commentsByIssue")[id];
    }
    const activity = state.activityByIssue[id];
    if (activity) {
      removed.activity[id] = activity;
      delete draft.own("activityByIssue")[id];
    }
  }
  removed.notifications = state.notifications.filter((n) => gone.has(n.issue));
  if (removed.notifications.length) {
    state.notifications = state.notifications.filter((n) => !gone.has(n.issue));
  }
  state.favorites.forEach((favorite, index) => {
    if (favorite.kind === "issue" && gone.has(Number(favorite.id))) {
      removed.favorites.push({ index, favorite });
    }
  });
  if (removed.favorites.length) {
    state.favorites = state.favorites.filter(
      ({ kind, id }) => kind !== "issue" || !gone.has(Number(id))
    );
  }
  return { before, removed };
}

function addComment(draft: Draft, comment: Comment) {
  if (!(comment.issue in draft.state.issues)) return false;
  const table = draft.own("commentsByIssue");
  table[comment.issue] = [...(table[comment.issue] ?? []), comment];
  draft.state.commentCount++;
  return true;
}

function addNotifications({ state }: Draft, added: Notification[]) {
  if (!added.length) return;
  state.notifications = [...added, ...state.notifications]
    .sort((a, b) => b.at - a.at)
    .slice(0, MAX_NOTIFICATIONS);
}

function addUndo(
  { state }: Draft,
  label: string,
  before: UndoStep["before"],
  firstActivity: number,
  removed: Removed = { comments: {}, activity: {}, notifications: [], favorites: [] }
) {
  const step: UndoStep = { label, before, activity: [firstActivity, state.nextId], removed };
  state.undo = [...state.undo, step].slice(-MAX_UNDO);
}

/** Puts back what a step changed, and keeps what teammates have changed since. */
function revert({ state }: Draft, before: Issue, [first, end]: UndoStep["activity"]): Issue {
  const current = state.issues[before.id];
  if (!current) return before;
  const since = (state.activityByIssue[before.id] ?? []).filter(({ id }) => Number(id) >= first);
  const own = since.filter(({ id }) => Number(id) < end).map(({ field }) => field as IssueField);
  // Deleting an issue clears references to it without adding activity.
  const fields = own.length ? own : (["parent", "blockedBy"] as const);
  const issue = { ...current };
  for (const field of fields) Object.assign(issue, { [field]: before[field] });
  if (own.includes("status")) issue.completedAt = before.completedAt;
  if (own.length === since.length) issue.updatedAt = before.updatedAt;
  return issue;
}

function undo(draft: Draft) {
  const { state } = draft;
  const step = state.undo[state.undo.length - 1];
  if (!step) return;
  state.undo = state.undo.slice(0, -1);

  remove(draft, step.before.filter(({ id, issue }) => !issue && id in state.issues).map(({ id }) => id));
  for (const { issue } of step.before) if (issue) draft.put(revert(draft, issue, step.activity));
  for (const { id } of step.before) {
    const issue = state.issues[id];
    // A teammate may have moved the old parent under this issue since.
    if (issue && issue.parent !== null && isCycle(state.issues, id, issue.parent)) {
      draft.put({ ...issue, parent: null });
    }
  }

  const [first, end] = step.activity;
  if (first < end) {
    const table = draft.own("activityByIssue");
    for (const { id } of step.before) {
      const kept = table[id]?.filter((a) => Number(a.id) < first || Number(a.id) >= end);
      if (kept?.length) table[id] = kept;
      else delete table[id];
    }
  }

  const { comments, activity, notifications, favorites } = step.removed;
  for (const id in comments) {
    draft.own("commentsByIssue")[id] = comments[id]!;
    state.commentCount += comments[id]!.length;
  }
  for (const id in activity) draft.own("activityByIssue")[id] = activity[id]!;
  addNotifications(draft, notifications);
  if (favorites.length) {
    state.favorites = [...state.favorites];
    for (const { index, favorite } of favorites) state.favorites.splice(index, 0, favorite);
  }
}

function sync(draft: Draft, { created, issues, comments }: ReturnType<typeof synced>["payload"]) {
  const { state } = draft;
  const added: Notification[] = [];
  const notify = (kind: Notification["kind"], issue: number, actor: number, at: number) => {
    if (actor === ME) return;
    added.unshift({ id: String(state.nextId++), issue, actor, at, kind, read: false });
  };
  for (const { issue, actor, at } of created) {
    if (create(draft, issue, actor, at)?.assignee === ME) notify("assigned", issue.id, actor, at);
  }
  for (const { id, changes, actor, at } of issues) {
    const before = change(draft, id, changes, actor, at);
    if (!before) continue;
    const { assignee, status } = state.issues[id]!;
    if (assignee === ME && before.assignee !== ME) notify("assigned", id, actor, at);
    else if (before.assignee === ME && status !== before.status) notify("status", id, actor, at);
  }
  for (const comment of comments) {
    if (addComment(draft, comment) && state.issues[comment.issue]!.assignee === ME) {
      notify("comment", comment.issue, comment.author, comment.createdAt);
    }
  }
  addNotifications(draft, added);
}

const keyOf = ({ teams }: State, { team, number }: Issue) => `${teams[team]?.key}-${number}`;

/** Applies an action the page sent. Returns false if it is not one. */
function apply(draft: Draft, action: AnyAction): boolean {
  const { state } = draft;
  const firstActivity = state.nextId;
  if (issueCreated.match(action)) {
    const { issue, actor, at } = action.payload;
    const created = create(draft, issue, actor, at);
    if (created) {
      const label = `Create ${keyOf(state, created)}`;
      addUndo(draft, label, [{ id: created.id, issue: null }], firstActivity);
    }
  } else if (issuesChanged.match(action)) {
    const { ids, changes, actor, at } = action.payload;
    const before: UndoStep["before"] = [];
    for (const id of new Set(ids)) {
      const issue = change(draft, id, changes, actor, at);
      if (issue) before.push({ id, issue });
    }
    if (before.length) {
      const names = FIELDS.filter((field) => changes[field] !== undefined).map((f) => FIELD_NAMES[f]);
      const target = before.length === 1 ? keyOf(state, before[0]!.issue!) : `${before.length} issues`;
      addUndo(draft, `Change ${names.join(" and ")} of ${target}`, before, firstActivity);
    }
  } else if (issuesDeleted.match(action)) {
    const ids = [...new Set(action.payload.ids)].filter((id) => id in state.issues);
    if (ids.length) {
      const target = ids.length === 1 ? keyOf(state, state.issues[ids[0]!]!) : `${ids.length} issues`;
      const { before, removed } = remove(draft, ids);
      addUndo(draft, `Delete ${target}`, before, firstActivity, removed);
    }
  } else if (commentAdded.match(action)) {
    addComment(draft, action.payload);
  } else if (undone.match(action)) {
    undo(draft);
  } else if (notificationsRead.match(action)) {
    const { ids, read } = action.payload;
    const matches = new Set(ids === "all" ? [] : ids);
    state.notifications = state.notifications.map((n) =>
      n.read !== read && (ids === "all" || matches.has(n.id)) ? { ...n, read } : n
    );
  } else if (viewSaved.match(action)) {
    const view = action.payload;
    state.savedViews = state.savedViews.some((v) => v.id === view.id)
      ? state.savedViews.map((v) => (v.id === view.id ? view : v))
      : [...state.savedViews, view];
  } else if (viewDeleted.match(action)) {
    const id = action.payload;
    state.savedViews = state.savedViews.filter((v) => v.id !== id);
    state.favorites = state.favorites.filter((f) => f.kind !== "view" || f.id !== id);
  } else if (favoriteToggled.match(action)) {
    const { kind, id } = action.payload;
    const others = state.favorites.filter((f) => f.kind !== kind || f.id !== id);
    state.favorites =
      others.length < state.favorites.length ? others : [...others, action.payload];
  } else if (projectCreated.match(action)) {
    state.projects = { ...state.projects, [action.payload.id]: action.payload };
  } else if (synced.match(action)) {
    sync(draft, action.payload);
  } else {
    return false;
  }
  state.revision++;
  return true;
}

// Written without Immer, which takes about 70 ms to copy a table of 300,000 issues for one change.
export function workspace(
  state: WorkspaceState | undefined = empty,
  action: AnyAction
): WorkspaceState {
  if (loading.match(action)) {
    // Drops the old data first, so two workspaces are never in memory at once.
    return { ...empty, phase: "loading", size: action.payload.size, revision: state.revision };
  }
  if (loaded.match(action)) return fromSeed(action.payload);
  const draft = new Draft(state);
  if (replayed.match(action)) {
    for (const one of action.payload.actions) apply(draft, one);
    draft.state.revision = action.payload.revision;
    return draft.state;
  }
  return apply(draft, action) ? draft.state : state;
}
