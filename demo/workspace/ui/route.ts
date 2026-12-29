import { useSyncExternalStore } from "react";
import { ME, PRIORITIES, STATUSES, viewOf } from "../contract";
import type { Filters, GroupBy, NewIssue, OrderBy, Scope, ViewSpec } from "../contract";

export type Route =
  | { page: "issues"; view: ViewSpec }
  | { page: "issue"; id: number }
  | { page: "inbox" }
  | { page: "projects" | "insights"; team: number | null }
  | { page: "project" | "cycle"; id: number }
  | { page: "cycles"; team: number };

const SCOPES: Scope["type"][] = ["all", "team", "assigned", "created", "project", "cycle"];
const GROUPS: GroupBy[] = ["status", "priority", "assignee", "project", "cycle", "label", "none"];
const ORDERS: OrderBy[] = ["priority", "updated", "created", "due", "points", "title"];
const FILTERS: (keyof Filters)[] = ["status", "priority", "assignee", "project", "label"];

const DEFAULT: Route = { page: "issues", view: viewOf({ type: "assigned", id: ME }) };

/** Such as `#/issues/team/3?layout=board&q=login&assignee=none,12`. Defaults are left out. */
export function href(route: Route): string {
  switch (route.page) {
    case "inbox":
      return "#/inbox";
    case "issue":
    case "project":
    case "cycle":
      return `#/${route.page}/${route.id}`;
    case "projects":
    case "insights":
    case "cycles":
      return route.team === null ? `#/${route.page}` : `#/${route.page}/${route.team}`;
    case "issues":
      return viewHref(route.view);
  }
}

function viewHref(view: ViewSpec) {
  const { scope } = view;
  const normal = viewOf(scope);
  const query: string[] = [];
  const add = (key: string, value: string) => query.push(`${key}=${value}`);

  if (view.layout !== normal.layout) add("layout", view.layout);
  if (view.query) add("q", encodeURIComponent(view.query));
  for (const key of FILTERS) {
    const values = view.filters[key];
    if (values?.length) add(key, values.map((value) => value ?? "none").join(","));
  }
  if (view.groupBy !== normal.groupBy) add("group", view.groupBy);
  if (view.orderBy !== normal.orderBy) add("order", view.orderBy);
  if (view.collapsed.length) add("collapsed", view.collapsed.map(encodeURIComponent).join(","));

  const path = scope.type === "all" ? "#/issues/all" : `#/issues/${scope.type}/${scope.id}`;
  return query.length ? `${path}?${query.join("&")}` : path;
}

const toId = (text: string | undefined) => (/^\d{1,15}$/.test(text ?? "") ? Number(text) : null);
const oneOf = <T extends string>(values: T[], text: string | null | undefined) =>
  values.find((value) => value === text);

/** Anything it cannot read becomes the default, so an old or edited link still opens. */
export function parse(hash: string): Route {
  const at = hash.indexOf("?");
  const [page, first, second] = (at < 0 ? hash : hash.slice(0, at)).replace(/^#?\/?/, "").split("/");
  const id = toId(first);
  switch (page) {
    case "inbox":
      return { page };
    case "projects":
    case "insights":
      return { page, team: id };
    case "issue":
    case "project":
    case "cycle":
      return id === null ? DEFAULT : { page, id };
    case "cycles":
      return id === null ? DEFAULT : { page, team: id };
    case "issues": {
      const type = oneOf(SCOPES, first);
      const scopeId = toId(second);
      if (type === "all") return { page, view: parseView({ type }, hash.slice(at + 1 || hash.length)) };
      if (!type || scopeId === null) return DEFAULT;
      return { page, view: parseView({ type, id: scopeId }, hash.slice(at + 1 || hash.length)) };
    }
    default:
      return DEFAULT;
  }
}

function parseView(scope: Scope, search: string): ViewSpec {
  const params = new URLSearchParams(search);
  const normal = viewOf(scope);
  const list = (key: string) => params.get(key)?.split(",").filter(Boolean) ?? [];
  const ids = (key: string, below = Infinity) =>
    list(key).map(toId).filter((id): id is number => id !== null && id < below);
  const idsOrNone = (key: string) =>
    list(key)
      .map((text) => (text === "none" ? null : toId(text) ?? undefined))
      .filter((id): id is number | null => id !== undefined);

  const filters: Filters = {};
  const status = ids("status", STATUSES.length);
  const priority = ids("priority", PRIORITIES.length);
  const assignee = idsOrNone("assignee");
  const project = idsOrNone("project");
  const label = ids("label");
  if (status.length) filters.status = status;
  if (priority.length) filters.priority = priority;
  if (assignee.length) filters.assignee = assignee;
  if (project.length) filters.project = project;
  if (label.length) filters.label = label;

  return {
    scope,
    layout: params.get("layout") === "board" ? "board" : normal.layout,
    query: params.get("q") ?? "",
    filters,
    groupBy: oneOf(GROUPS, params.get("group")) ?? normal.groupBy,
    orderBy: oneOf(ORDERS, params.get("order")) ?? normal.orderBy,
    collapsed: list("collapsed"),
  };
}

const routeListeners = new Set<() => void>();
const notifyRoute = () => routeListeners.forEach((listener) => listener());

function subscribeRoute(listener: () => void) {
  if (!routeListeners.size) window.addEventListener("hashchange", notifyRoute);
  routeListeners.add(listener);
  return () => {
    routeListeners.delete(listener);
    if (!routeListeners.size) window.removeEventListener("hashchange", notifyRoute);
  };
}

let current: { hash: string; route: Route } | null = null;

function getRoute() {
  const { hash } = window.location;
  if (current?.hash !== hash) current = { hash, route: parse(hash) };
  return current!.route;
}

/** The same object for as long as the hash does not change. */
export const useRoute = (): Route => useSyncExternalStore(subscribeRoute, getRoute);

export function navigate(route: Route, { replace = false }: { replace?: boolean } = {}): void {
  const hash = href(route);
  if (hash === window.location.hash) return;
  if (replace) window.history.replaceState(null, "", hash);
  else window.history.pushState(null, "", hash);
  // The browser only reports hash changes that it made itself.
  notifyRoute();
}

let request: { defaults: Partial<NewIssue>; close: () => void } | null = null;
const requestListeners = new Set<() => void>();

function setRequest(next: typeof request) {
  request = next;
  requestListeners.forEach((listener) => listener());
}

function subscribeRequest(listener: () => void) {
  requestListeners.add(listener);
  return () => void requestListeners.delete(listener);
}

export function openCreateIssue(defaults: Partial<NewIssue> = {}): void {
  setRequest({ defaults, close: () => setRequest(null) });
}

/** What `App` renders the `CreateIssue` dialog from. Null while it is closed. */
export const useCreateIssueRequest = () => useSyncExternalStore(subscribeRequest, () => request);
