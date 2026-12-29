import type { Filters, GroupBy, IssueChanges, NewIssue, Project, Table, ViewSpec } from "../contract";

export const ROW = 32;
export const STEP = 20;
/** The most issues that can be selected at once, as many as `issueIds` returns. */
export const MAX_SELECTED = 1_000;

export const GROUPS: Record<GroupBy, string> = {
  status: "Status",
  priority: "Priority",
  assignee: "Assignee",
  project: "Project",
  cycle: "Cycle",
  label: "Label",
  none: "No grouping",
};

/** Identifies what a view shows. Collapsing a group or changing the layout is not a new view. */
export const viewKey = ({ scope, query, filters, groupBy, orderBy }: ViewSpec) =>
  JSON.stringify([scope, query, filters, groupBy, orderBy]);

/** The first row to request. Rounded, so that scrolling requests a window every 20 rows. */
export const windowStart = (scrollTop: number) =>
  Math.max(0, (Math.floor(scrollTop / ROW / STEP) - 1) * STEP);

/** Enough rows to fill the viewport until the next step, and at least 80. */
export const windowSize = (height: number) =>
  Math.max(80, Math.ceil((height / ROW + 1) / STEP + 2) * STEP);

/** What an issue needs to be in this group. */
export function groupChanges(groupBy: GroupBy, key: string): IssueChanges {
  const id = key === "none" ? null : Number(key);
  switch (groupBy) {
    case "status":
    case "priority":
      return { [groupBy]: id ?? 0 };
    case "assignee":
    case "project":
    case "cycle":
      return { [groupBy]: id };
    case "label":
      return { labels: id === null ? [] : [id] };
    case "none":
      return {};
  }
}

const only = <T>(values: T[] | undefined) => (values?.length === 1 ? values[0] : undefined);

/** Defaults that make a new issue show up in this view, and in this group of it. */
export function createDefaults(
  { scope, filters, groupBy }: ViewSpec,
  projects: Table<Project>,
  group?: string
): Partial<NewIssue> {
  const defaults: Partial<NewIssue> = {};
  const status = only(filters.status);
  const priority = only(filters.priority);
  const assignee = only(filters.assignee);
  const project = only(filters.project);
  const label = only(filters.label);
  if (status !== undefined) defaults.status = status;
  if (priority !== undefined) defaults.priority = priority;
  if (assignee !== undefined) defaults.assignee = assignee;
  if (project !== undefined) defaults.project = project;
  if (label !== undefined) defaults.labels = [label];
  if (group !== undefined) Object.assign(defaults, groupChanges(groupBy, group));
  if (scope.type === "team") defaults.team = scope.id;
  if (scope.type === "assigned") defaults.assignee = scope.id;
  if (scope.type === "project") defaults.project = scope.id;
  if (scope.type === "cycle") defaults.cycle = scope.id;
  const team = defaults.project != null ? projects[defaults.project]?.team : undefined;
  if (team !== undefined) defaults.team ??= team;
  return defaults;
}

/** Adds or removes one value. A filter without values is removed. */
export function toggleFilter<K extends keyof Filters>(
  filters: Filters,
  field: K,
  value: NonNullable<Filters[K]>[number]
): Filters {
  const { [field]: current = [], ...rest } = filters;
  const values = current as unknown[];
  const next = values.includes(value) ? values.filter((v) => v !== value) : [...values, value];
  return next.length ? { ...filters, [field]: next } : (rest as Filters);
}
