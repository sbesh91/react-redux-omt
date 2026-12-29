// Every selector of the demo. The main thread and the worker run these same functions.
import { createSelector } from "@reduxjs/toolkit";
import { dequal } from "dequal";
import { createCachedSelector, LruMapCache } from "re-reselect";
import { createWorkerSelector } from "../../../src";
import type { WorkerSelector } from "../../../src";
import { DONE, ME, NOW, PRIORITIES, STATUSES } from "../contract";
import type {
  Cycle,
  CycleDetail,
  CycleSummary,
  Filters,
  Group,
  GroupBy,
  Issue,
  IssueList,
  IssueRef,
  OrderBy,
  Progress,
  Project,
  RootState,
  Scope,
  SelectorMap,
  Table,
  Team,
  TimelineEntry,
  ViewSpec,
} from "../contract";

const DAY = 86_400_000;
const WEEK = 7 * DAY;
const WEEKS = 12;
const MAX_IDS = 1_000;

// A result equal to the last one keeps its identity, so it is neither rendered nor posted again.
const createStableSelector = ((...funcs: any[]) =>
  (createSelector as any)(...funcs, {
    memoizeOptions: { resultEqualityCheck: dequal },
  })) as typeof createSelector;

/** Options for a selector that keeps the results of its `cacheSize` latest keys. */
const latest = (cacheSize: number) => ({
  selectorCreator: createStableSelector,
  cacheObject: new LruMapCache({ cacheSize }),
});

const tables = (state: RootState) => state.workspace;
const teamsOf = (state: RootState) => tables(state).teams;
const projectsOf = (state: RootState) => tables(state).projects;
const cyclesOf = (state: RootState) => tables(state).cycles;
const issuesOf = (state: RootState) => tables(state).issues;
const allIssues = createSelector(issuesOf, (issues) => Object.values(issues));

const find = <T>(table: Table<T>, id: number | null | undefined): T | undefined =>
  id == null ? undefined : table[id];

/** One pass over the issues per issues table, shared by every view, row, and page. */
const indexBy = (field: "team" | "assignee" | "creator" | "project" | "cycle" | "parent" | "blockedBy") =>
  createSelector(allIssues, (issues) => {
    const index: Table<Issue[]> = {};
    for (const issue of issues) {
      const id = issue[field];
      if (id !== null) (index[id] ??= []).push(issue);
    }
    return index;
  });
const byTeam = indexBy("team");
const byAssignee = indexBy("assignee");
const byCreator = indexBy("creator");
const byProject = indexBy("project");
const byCycle = indexBy("cycle");
const byParent = indexBy("parent");
const byBlocker = indexBy("blockedBy");

const isOpen = (issue: Issue) => issue.status < DONE;
const countOpen = (issues: Issue[] = []) =>
  issues.reduce((n, issue) => n + Number(isOpen(issue)), 0);

const keyOf = (issue: Issue, teams: Table<Team>) =>
  `${teams[issue.team]?.key ?? "?"}-${issue.number}`;
const refOf = (issue: Issue, teams: Table<Team>): IssueRef => ({
  id: issue.id,
  key: keyOf(issue, teams),
  title: issue.title,
  status: issue.status,
});

/** Canceled issues are left out. */
function progressOf(issues: Issue[] = [], weight: (issue: Issue) => number = () => 1): Progress {
  const progress = { done: 0, total: 0, started: 0 };
  for (const issue of issues) {
    if (issue.status > DONE) continue;
    const amount = weight(issue);
    progress.total += amount;
    if (issue.status === DONE) progress.done += amount;
    // In review and in progress come first in STATUSES.
    if (issue.status < 2) progress.started += amount;
  }
  return progress;
}
const points = (issue: Issue) => issue.points;

// Lists and boards

const { compare } = new Intl.Collator("en", { numeric: true });
/** No priority comes after low. */
const priorityRank = (priority: number) => priority || PRIORITIES.length;

const orders: Record<OrderBy, (a: Issue, b: Issue) => number> = {
  priority: (a, b) =>
    priorityRank(a.priority) - priorityRank(b.priority) || b.updatedAt - a.updatedAt,
  updated: (a, b) => b.updatedAt - a.updatedAt,
  created: (a, b) => b.createdAt - a.createdAt,
  // Two issues without a due date must compare as 0, and Infinity - Infinity does not.
  due: (a, b) => (a.dueDate ?? Number.MAX_VALUE) - (b.dueDate ?? Number.MAX_VALUE),
  points: (a, b) => b.points - a.points,
  title: (a, b) => compare(a.title, b.title),
};

// Groups are sorted when a window first shows them, since most issues sit in Done, far off screen.
const sortedGroups = new WeakMap<Issue[], Partial<Record<OrderBy, Issue[]>>>();
function sorted(issues: Issue[], orderBy: OrderBy) {
  let orderings = sortedGroups.get(issues);
  if (!orderings) sortedGroups.set(issues, (orderings = {}));
  const order = orders[orderBy];
  return (orderings[orderBy] ??= [...issues].sort((a, b) => order(a, b) || a.id - b.id));
}

function matcher(query: string, filters: Filters, teams: Table<Team>) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const allows = <T>(list: T[] | undefined, value: T) => !list?.length || list.includes(value);
  const { label } = filters;
  return (issue: Issue) => {
    if (!allows(filters.status, issue.status)) return false;
    if (!allows(filters.priority, issue.priority)) return false;
    if (!allows(filters.assignee, issue.assignee)) return false;
    if (!allows(filters.project, issue.project)) return false;
    if (label?.length && !issue.labels.some((id) => label.includes(id))) return false;
    if (!words.length) return true;
    const text = `${keyOf(issue, teams)} ${issue.title}`.toLowerCase();
    return words.every((word) => text.includes(word));
  };
}

const groupIds: Record<GroupBy, (issue: Issue) => number | null> = {
  status: (issue) => issue.status,
  priority: (issue) => issue.priority,
  assignee: (issue) => issue.assignee,
  project: (issue) => issue.project,
  cycle: (issue) => issue.cycle,
  label: (issue) => issue.labels[0] ?? null,
  none: () => null,
};
const ungrouped: Record<GroupBy, string> = {
  status: "No status",
  priority: PRIORITIES[0]!,
  assignee: "Unassigned",
  project: "No project",
  cycle: "No cycle",
  label: "No label",
  none: "All issues",
};

interface IssueGroup extends Group {
  issues: Issue[];
}

type Grouping = Pick<ViewSpec, "scope" | "query" | "filters" | "groupBy">;
/** The parts of a view that decide which issues are in which group. */
const groupingKey = (_: RootState, { scope, query, filters, groupBy }: ViewSpec) =>
  JSON.stringify({ scope, query, filters, groupBy });

const scopes: Record<Exclude<Scope["type"], "all">, (state: RootState) => Table<Issue[]>> = {
  team: byTeam,
  assigned: byAssignee,
  created: byCreator,
  project: byProject,
  cycle: byCycle,
};
const inScope = (state: RootState, { scope }: ViewSpec) =>
  scope.type === "all" ? allIssues(state) : scopes[scope.type](state)[scope.id];

/** The filtered issues of a view by group, in group order. Shared by lists, ids, and boards. */
const issueGroups = createCachedSelector(
  inScope,
  groupingKey,
  teamsOf,
  (state: RootState) => tables(state).people,
  projectsOf,
  cyclesOf,
  (state: RootState) => tables(state).labels,
  (issues = [], key, teams, people, projects, cycles, labels) => {
    const { scope, query, filters, groupBy } = JSON.parse(key) as Grouping;
    const matches = matcher(query, filters, teams);
    const idOf = groupIds[groupBy];
    const found = new Map<number | null, Issue[]>();
    for (const issue of issues) {
      if (!matches(issue)) continue;
      const id = idOf(issue);
      const group = found.get(id);
      if (group) group.push(issue);
      else found.set(id, [issue]);
    }

    const cycleName = (id: number) => {
      const cycle = cycles[id];
      // Every team has a Cycle 1, so views of several teams say whose it is.
      return cycle && scope.type !== "team"
        ? `${teams[cycle.team]?.key ?? "?"} ${cycle.name}`
        : cycle?.name;
    };
    const names: Record<GroupBy, (id: number) => string | undefined> = {
      status: (id) => STATUSES[id],
      priority: (id) => PRIORITIES[id],
      assignee: (id) => people[id]?.name,
      project: (id) => projects[id]?.name,
      cycle: cycleName,
      label: (id) => labels[id]?.name,
      none: () => undefined,
    };
    const byName = (a: number, b: number) =>
      compare(names[groupBy](a) ?? "", names[groupBy](b) ?? "");
    const compareIds: Record<GroupBy, (a: number, b: number) => number> = {
      status: (a, b) => a - b,
      priority: (a, b) => priorityRank(a) - priorityRank(b),
      assignee: byName,
      project: byName,
      // Newest first.
      cycle: (a, b) => (cycles[b]?.start ?? 0) - (cycles[a]?.start ?? 0) || byName(a, b),
      label: byName,
      none: () => 0,
    };
    return [...found]
      .sort(([a], [b]) => {
        if (a === null || b === null) return Number(a === null) - Number(b === null);
        return compareIds[groupBy](a, b) || a - b;
      })
      .map(([id, group]): IssueGroup => ({
        key: id === null ? "none" : String(id),
        name: id === null ? ungrouped[groupBy] : names[groupBy](id) ?? "Unknown",
        count: group.length,
        issues: group,
      }));
  }
)({ keySelector: groupingKey, cacheObject: new LruMapCache({ cacheSize: 10 }) });

// The selectors below take groups and rows in place of the state, because each cached
// selector holds on to its last arguments, and an old state is a copy of the issues table.
const groupsParam = (groups: IssueGroup[]) => groups;
const viewParam = (_: IssueGroup[], view: ViewSpec) => view;
const firstParam = (_: IssueGroup[], __: ViewSpec, first: number) => first;
const countParam = (_: IssueGroup[], __: ViewSpec, ___: number, count: number) => count;

const isCollapsed = ({ groupBy, collapsed }: ViewSpec, { key }: Group) =>
  groupBy !== "none" && collapsed.includes(key);

const listWindow = createCachedSelector(
  groupsParam,
  viewParam,
  firstParam,
  countParam,
  (groups, view, first, count): IssueList => {
    const start = Math.max(0, first);
    const end = start + count;
    const items: IssueList["items"] = [];
    let total = 0;
    let row = 0;
    for (const group of groups) {
      total += group.count;
      if (view.groupBy !== "none") {
        if (row >= start && row < end) {
          const { key, name, count } = group;
          items.push({ kind: "group", group: { key, name, count } });
        }
        row++;
      }
      if (isCollapsed(view, group)) continue;
      const from = Math.max(0, start - row);
      const to = Math.min(group.count, end - row);
      if (from < to) {
        for (const { id } of sorted(group.issues, view.orderBy).slice(from, to)) {
          items.push({ kind: "issue", id });
        }
      }
      row += group.count;
    }
    return { total, length: row, first: start, items };
  }
)({
  // A worker store keeps the windows just scrolled past subscribed for some seconds.
  ...latest(50),
  keySelector: (_, view, first, count) => JSON.stringify([view, first, count]),
});

const listIds = createCachedSelector(groupsParam, viewParam, (groups, view) => {
  const ids: number[] = [];
  for (const group of groups) {
    if (ids.length >= MAX_IDS) break;
    // Boards have no collapsed groups.
    if (view.layout === "list" && isCollapsed(view, group)) continue;
    const issues = sorted(group.issues, view.orderBy).slice(0, MAX_IDS - ids.length);
    ids.push(...issues.map((issue) => issue.id));
  }
  return ids;
})({ ...latest(10), keySelector: (_, view) => JSON.stringify(view) });

const boardColumns = createCachedSelector(
  groupsParam,
  viewParam,
  firstParam,
  (groups, { groupBy, orderBy }, perColumn) => {
    const columns =
      groupBy === "status"
        ? STATUSES.map(
            (name, status): IssueGroup =>
              groups.find((group) => group.key === String(status)) ?? {
                key: String(status),
                name,
                count: 0,
                issues: [],
              }
          )
        : groups;
    return columns.map(({ key, name, count, issues }) => ({
      key,
      name,
      count,
      ids: sorted(issues, orderBy)
        .slice(0, perColumn)
        .map((issue) => issue.id),
    }));
  }
)({ ...latest(10), keySelector: (_, view, perColumn) => JSON.stringify([view, perColumn]) });

// Issues

const rowOf = createCachedSelector(
  (issue: Issue) => issue,
  (_: Issue, teams: Table<Team>) => teams,
  (_: Issue, __: Table<Team>, children: Issue[] | undefined) => children,
  (_: Issue, __: Table<Team>, ___: Issue[] | undefined, blocker: Issue | undefined) => blocker,
  (issue, teams, children, blocker) => {
    const { done, total } = progressOf(children);
    return {
      ...refOf(issue, teams),
      priority: issue.priority,
      points: issue.points,
      assignee: issue.assignee,
      project: issue.project,
      labels: issue.labels,
      dueDate: issue.dueDate,
      createdAt: issue.createdAt,
      updatedAt: issue.updatedAt,
      subIssues: total ? { done, total } : null,
      blocked: !!blocker && isOpen(blocker),
    };
  }
)({ ...latest(2_000), keySelector: (issue) => issue.id });

const idParam = (_: RootState, id: number) => id;

const issueDetail = createCachedSelector(
  (state: RootState, id: number) => issuesOf(state)[id],
  (state: RootState, id: number) => find(issuesOf(state), issuesOf(state)[id]?.parent),
  (state: RootState, id: number) => find(issuesOf(state), issuesOf(state)[id]?.blockedBy),
  (state: RootState, id: number) => byBlocker(state)[id],
  (state: RootState, id: number) => byParent(state)[id],
  teamsOf,
  (issue, parent, blocker, blocks = [], children = [], teams) =>
    issue
      ? {
          ...issue,
          key: keyOf(issue, teams),
          parentRef: parent ? refOf(parent, teams) : null,
          blockedByRef: blocker ? refOf(blocker, teams) : null,
          blocks: blocks.map((other) => refOf(other, teams)),
          children: children.map((child) => refOf(child, teams)),
        }
      : null
)({ ...latest(10), keySelector: idParam });

const timeline = createCachedSelector(
  (state: RootState, id: number) => tables(state).commentsByIssue[id],
  (state: RootState, id: number) => tables(state).activityByIssue[id],
  (comments = [], activity = []) => {
    const time = (entry: TimelineEntry) =>
      entry.kind === "comment" ? entry.createdAt : entry.at;
    return [
      ...activity.map((entry): TimelineEntry => ({ kind: "activity", ...entry })),
      ...comments.map((entry): TimelineEntry => ({ kind: "comment", ...entry })),
    ].sort((a, b) => time(a) - time(b));
  }
)({ ...latest(10), keySelector: idParam });

const search = createCachedSelector(
  allIssues,
  teamsOf,
  (_: RootState, query: string) => query.trim().toLowerCase(),
  (_: RootState, __: string, limit: number) => limit,
  (issues, teams, query, limit) => {
    if (!query) return [];
    const rank = (issue: Issue) => {
      if (keyOf(issue, teams).toLowerCase() === query) return 0;
      return (isOpen(issue) ? 1 : 3) + Number(!issue.title.toLowerCase().startsWith(query));
    };
    return issues
      .filter(matcher(query, {}, teams))
      .map((issue) => ({ issue, rank: rank(issue) }))
      .sort(
        (a, b) =>
          a.rank - b.rank || b.issue.updatedAt - a.issue.updatedAt || a.issue.id - b.issue.id
      )
      .slice(0, limit)
      .map(({ issue }) => refOf(issue, teams));
  }
)({ ...latest(10), keySelector: (_, query, limit) => `${limit} ${query}` });

// Workspace

const status = createStableSelector(
  (state: RootState) => tables(state).phase,
  (state: RootState) => tables(state).size,
  allIssues,
  (state: RootState) => tables(state).commentCount,
  (phase, size, issues, comments) => ({ phase, size, issues: issues.length, comments })
);

const directory = createSelector(
  (state: RootState) => tables(state).people,
  teamsOf,
  projectsOf,
  (state: RootState) => tables(state).labels,
  (people, teams, projects, labels) => ({
    people: Object.values(people),
    teams: Object.values(teams),
    projects: Object.values(projects),
    labels: Object.values(labels),
  })
);

const openByTeam = createStableSelector(teamsOf, byTeam, (teams, index) => {
  const open: Table<number> = {};
  for (const { id } of Object.values(teams)) open[id] = countOpen(index[id]);
  return open;
});

const favorites = createStableSelector(
  (state: RootState) => tables(state).favorites,
  (state: RootState) => tables(state).savedViews,
  teamsOf,
  projectsOf,
  issuesOf,
  (favorites, views, teams, projects, issues) =>
    favorites.flatMap((favorite) => {
      const { kind, id } = favorite;
      const issue = kind === "issue" ? issues[Number(id)] : undefined;
      const names = {
        team: () => teams[Number(id)]?.name,
        project: () => projects[Number(id)]?.name,
        view: () => views.find((view) => view.id === id)?.name,
        issue: () => issue && `${keyOf(issue, teams)} ${issue.title}`,
      };
      const name = names[kind]();
      // Hidden while its record is gone, since a deleted issue can come back with undo.
      return name === undefined ? [] : [{ ...favorite, name }];
    })
);

const sidebar = createStableSelector(
  openByTeam,
  (state: RootState) => tables(state).notifications,
  (state: RootState) => byAssignee(state)[ME],
  (state: RootState) => tables(state).savedViews,
  favorites,
  (state: RootState) => tables(state).undo,
  (open, notifications, mine, savedViews, favorites, undo) => ({
    open,
    unread: notifications.filter((notification) => !notification.read).length,
    assigned: countOpen(mine),
    savedViews,
    favorites,
    undo: undo[undo.length - 1]?.label ?? null,
  })
);

const summarizeProject = (project: Project, issues?: Issue[]) => ({
  ...project,
  progress: progressOf(issues),
});

const projects = createCachedSelector(
  projectsOf,
  byProject,
  (_: RootState, team: number | null) => team,
  (projects, index, team) =>
    Object.values(projects)
      .filter((project) => team === null || project.team === team)
      .map((project) => summarizeProject(project, index[project.id]))
)({ ...latest(10), keySelector: (_, team) => team });

const project = createCachedSelector(
  (state: RootState, id: number) => projectsOf(state)[id],
  (state: RootState, id: number) => byProject(state)[id],
  (project, issues) => (project ? summarizeProject(project, issues) : null)
)({ ...latest(10), keySelector: idParam });

const summarizeCycle = (cycle: Cycle, issues?: Issue[]): CycleSummary => ({
  ...cycle,
  state: cycle.end <= NOW ? "past" : cycle.start <= NOW ? "current" : "upcoming",
  progress: progressOf(issues, points),
});

const cycles = createCachedSelector(
  cyclesOf,
  byCycle,
  (_: RootState, team: number) => team,
  (cycles, index, team) =>
    Object.values(cycles)
      .filter((cycle) => cycle.team === team)
      .sort((a, b) => a.start - b.start || a.id - b.id)
      .map((cycle) => summarizeCycle(cycle, index[cycle.id]))
)({ ...latest(10), keySelector: idParam });

function burnup(cycle: Cycle, issues: Issue[]) {
  const days: CycleDetail["burnup"] = [];
  const end = Math.min(cycle.end, NOW);
  for (let at = cycle.start; at < end; at += DAY) {
    // The clock runs on past NOW, so today counts every change made in the demo.
    const until = at + DAY >= NOW ? Infinity : at + DAY;
    const day = { at, scope: 0, done: 0 };
    for (const issue of issues) {
      if (issue.status > DONE || issue.createdAt > until) continue;
      day.scope += issue.points;
      if (issue.status === DONE && (issue.completedAt ?? issue.updatedAt) <= until) {
        day.done += issue.points;
      }
    }
    days.push(day);
  }
  return days;
}

const cycle = createCachedSelector(
  (state: RootState, id: number) => cyclesOf(state)[id],
  (state: RootState, id: number) => byCycle(state)[id],
  (cycle, issues = []) =>
    cycle ? { ...summarizeCycle(cycle, issues), burnup: burnup(cycle, issues) } : null
)({ ...latest(10), keySelector: idParam });

const inbox = createStableSelector(
  (state: RootState) => tables(state).notifications,
  issuesOf,
  teamsOf,
  (notifications, issues, teams) =>
    notifications.map((notification) => {
      const issue = issues[notification.issue];
      return { ...notification, ref: issue ? refOf(issue, teams) : null };
    })
);

function median(values: number[]) {
  if (!values.length) return 0;
  values.sort((a, b) => a - b);
  const middle = values.length >> 1;
  return values.length % 2 ? values[middle]! : (values[middle - 1]! + values[middle]!) / 2;
}

const insights = createCachedSelector(
  (state: RootState, team: number | null) =>
    team === null ? allIssues(state) : byTeam(state)[team],
  (state: RootState) => tables(state).people,
  (issues = [], people) => {
    const start = NOW - WEEKS * WEEK;
    const weekly = Array.from({ length: WEEKS }, (_, week) => ({
      at: start + week * WEEK,
      created: 0,
      completed: 0,
    }));
    // The clock runs on past NOW, and changes made in the demo belong to the last week.
    const weekOf = (at: number) => weekly[Math.min(WEEKS - 1, Math.floor((at - start) / WEEK))];
    const statuses = STATUSES.map(() => 0);
    const priorities = PRIORITIES.map(() => 0);
    const assignees = new Map<number, number>();
    const days: number[] = [];
    for (const issue of issues) {
      const { assignee, createdAt, completedAt } = issue;
      statuses[issue.status]++;
      priorities[issue.priority]++;
      if (isOpen(issue) && assignee !== null) {
        assignees.set(assignee, (assignees.get(assignee) ?? 0) + 1);
      }
      const created = weekOf(createdAt);
      if (created) created.created++;
      const completed =
        issue.status === DONE && completedAt !== null ? weekOf(completedAt) : undefined;
      if (completed) {
        completed.completed++;
        days.push((completedAt! - createdAt) / DAY);
      }
    }
    return {
      open: statuses.slice(0, DONE).reduce((sum, n) => sum + n, 0),
      weekly,
      byStatus: STATUSES.map((name, id) => ({ key: String(id), name, count: statuses[id]! })),
      byPriority: [1, 2, 3, 4, 0].map((id) => ({
        key: String(id),
        name: PRIORITIES[id]!,
        count: priorities[id]!,
      })),
      byAssignee: [...assignees]
        .sort(([a, m], [b, n]) => n - m || a - b)
        .slice(0, 10)
        .map(([id, count]) => ({ key: String(id), name: people[id]?.name ?? "Unknown", count })),
      cycleDays: Math.round(median(days) * 10) / 10,
    };
  }
)({ ...latest(10), keySelector: (_, team) => team });

const functions: SelectorMap = {
  status,
  revision: (state) => tables(state).revision,
  directory,
  sidebar,
  issueList: (state, view, first, count) =>
    listWindow(issueGroups(state, view), view, first, count),
  issueIds: (state, view) => listIds(issueGroups(state, view), view),
  board: (state, view, perColumn) => boardColumns(issueGroups(state, view), view, perColumn),
  issueRow: (state, id) => {
    const issues = issuesOf(state);
    const issue = issues[id];
    return issue
      ? rowOf(issue, teamsOf(state), byParent(state)[id], find(issues, issue.blockedBy))
      : null;
  },
  issueDetail,
  timeline,
  search,
  projects,
  project,
  cycles,
  cycle,
  inbox,
  insights,
};

export const selectors = Object.fromEntries(
  Object.entries(functions).map(([name, fn]) => [name, createWorkerSelector(name, fn)])
) as { [K in keyof SelectorMap]: WorkerSelector<SelectorMap[K]> };
