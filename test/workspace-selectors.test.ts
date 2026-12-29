import * as assert from "assert";
import "mocha";
import * as nodeModule from "module";
import type {
  Issue,
  ListItem,
  RootState,
  SelectorMap,
  Table,
  ViewSpec,
  WorkspaceState,
} from "../demo/workspace/contract";

// Node cannot see the named exports of Redux Toolkit's CommonJS build, so the demo gets the ES one.
(nodeModule as any).registerHooks({
  resolve(specifier: string, context: { parentURL?: string }, next: Function) {
    if (specifier !== "@reduxjs/toolkit" || !context.parentURL?.includes("/demo/workspace/")) {
      return next(specifier, context);
    }
    const file = "../node_modules/@reduxjs/toolkit/dist/redux-toolkit.esm.js";
    return { url: new URL(file, import.meta.url).href, format: "module", shortCircuit: true };
  },
});
const { ME, NOW, STATUSES, viewOf } = await import("../demo/workspace/contract");
const { selectors } = await import("../demo/workspace/state/selectors");

const DAY = 86_400_000;
const [IN_REVIEW, IN_PROGRESS, TODO, BACKLOG, DONE, CANCELED] = [0, 1, 2, 3, 4, 5];

function select<K extends keyof SelectorMap>(
  name: K,
  ...args: Parameters<SelectorMap[K]>
): ReturnType<SelectorMap[K]> {
  return (selectors[name].fn as (...args: unknown[]) => ReturnType<SelectorMap[K]>)(...args);
}

const table = <T extends { id: number }>(rows: T[]): Table<T> =>
  Object.fromEntries(rows.map((row) => [row.id, row]));

const issue = (id: number, changes: Partial<Issue> = {}): Issue => ({
  id,
  number: id,
  title: `Issue ${id}`,
  description: "",
  team: 0,
  status: TODO,
  priority: 3,
  points: 1,
  creator: 0,
  assignee: null,
  project: null,
  cycle: null,
  labels: [],
  parent: null,
  blockedBy: null,
  dueDate: null,
  createdAt: NOW - 100 * DAY,
  updatedAt: NOW - 50 * DAY,
  completedAt: null,
  ...changes,
});

const workspace = (changes: Partial<WorkspaceState> = {}): RootState => ({
  workspace: {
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
    ...changes,
  },
});

const color = "#888888";
const records: Partial<WorkspaceState> = {
  phase: "ready",
  teams: table([
    { id: 0, name: "Engineering", key: "ENG", color },
    { id: 1, name: "Design", key: "DES", color },
  ]),
  people: table([
    { id: 0, name: "Zoe", team: 0, color },
    { id: 1, name: "Adam", team: 0, color },
  ]),
  projects: table([
    { id: 0, name: "Search", team: 0, lead: 0, color, description: "", targetDate: null },
    { id: 1, name: "Brand", team: 1, lead: 1, color, description: "", targetDate: null },
  ]),
  labels: table([
    { id: 0, name: "Label 10", color },
    { id: 1, name: "Label 2", color },
  ]),
  cycles: table([
    { id: 0, name: "Cycle 1", team: 0, start: NOW - 21 * DAY, end: NOW - 7 * DAY },
    { id: 1, name: "Cycle 2", team: 0, start: NOW - 7 * DAY, end: NOW + 7 * DAY },
    { id: 2, name: "Cycle 3", team: 0, start: NOW + 7 * DAY, end: NOW + 21 * DAY },
  ]),
};
const withIssues = (issues: Issue[], changes: Partial<WorkspaceState> = {}) =>
  workspace({ ...records, issues: table(issues), ...changes });

const change = (state: RootState, id: number, changes: Partial<Issue>): RootState => ({
  workspace: {
    ...state.workspace,
    issues: { ...state.workspace.issues, [id]: { ...state.workspace.issues[id]!, ...changes } },
  },
});

const all = (changes: Partial<ViewSpec> = {}) => viewOf({ type: "all" }, changes);
/** Groups as "name count" and issues as ids. */
const brief = (items: ListItem[]) =>
  items.map((item) =>
    item.kind === "group" ? `${item.group.name} ${item.group.count}` : item.id
  );
const rows = (state: RootState, view: ViewSpec) => brief(select("issueList", state, view, 0, 99).items);
const ids = (state: RootState, view: ViewSpec) => select("issueIds", state, view);

describe("demo workspace selectors", () => {
  it("should work before anything is loaded", () => {
    const state = workspace();
    const nothing = { total: 0, length: 0, first: 0, items: [] };
    assert.deepStrictEqual(select("issueList", state, all(), 0, 20), nothing);
    assert.deepStrictEqual(ids(state, viewOf({ type: "team", id: 3 })), []);
    assert.deepStrictEqual(
      select("board", state, all(), 5).map((column) => [column.name, column.count]),
      STATUSES.map((name) => [name, 0])
    );
    for (const name of ["issueRow", "issueDetail", "project", "cycle"] as const) {
      assert.strictEqual(select(name, state, 1), null);
    }
    assert.deepStrictEqual(select("timeline", state, 1), []);
    assert.deepStrictEqual(select("search", state, "x", 5), []);
    assert.deepStrictEqual(select("projects", state, null), []);
    assert.deepStrictEqual(select("cycles", state, 0), []);
    assert.deepStrictEqual(select("inbox", state), []);
    assert.strictEqual(select("insights", state, null).open, 0);
    assert.strictEqual(select("insights", state, 0).cycleDays, 0);
    assert.strictEqual(select("revision", state), 0);
    assert.strictEqual(select("sidebar", state).undo, null);
    assert.deepStrictEqual(select("directory", state).people, []);
    assert.deepStrictEqual(select("status", state), {
      phase: "empty",
      size: 0,
      issues: 0,
      comments: 0,
    });
  });

  it("should name every selector after its key", () => {
    for (const [key, { name }] of Object.entries(selectors)) assert.strictEqual(name, key);
  });

  describe("lists", () => {
    const state = withIssues([
      issue(1, { status: DONE }),
      issue(2, { status: TODO, priority: 0 }),
      issue(3, { status: TODO, priority: 4 }),
      issue(4, { status: TODO, priority: 1 }),
      issue(5, { status: IN_PROGRESS }),
      issue(6, { status: IN_PROGRESS, team: 1 }),
    ]);

    it("should window over headers and issues", () => {
      const whole = ["In progress 2", 5, 6, "Todo 3", 4, 3, 2, "Done 1", 1];
      assert.deepStrictEqual(rows(state, all()), whole);
      for (let first = 0; first < 10; first++) {
        const list = select("issueList", state, all(), first, 3);
        assert.deepStrictEqual(brief(list.items), whole.slice(first, first + 3));
        assert.deepStrictEqual([list.total, list.length, list.first], [6, 9, first]);
      }
    });

    it("should keep the header of a collapsed group", () => {
      const view = all({ collapsed: [String(TODO)] });
      const list = select("issueList", state, view, 2, 3);
      assert.deepStrictEqual(brief(list.items), [6, "Todo 3", "Done 1"]);
      assert.deepStrictEqual([list.total, list.length], [6, 6]);
      assert.deepStrictEqual(ids(state, view), [5, 6, 1]);
    });

    it("should show only the scope", () => {
      const mine = withIssues([
        issue(1, { assignee: 1, creator: 0, project: 0, cycle: 1 }),
        issue(2, { assignee: 0, creator: 1, project: 1, cycle: 2, team: 1 }),
      ]);
      assert.deepStrictEqual(ids(mine, viewOf({ type: "team", id: 1 })), [2]);
      assert.deepStrictEqual(ids(mine, viewOf({ type: "assigned", id: 1 })), [1]);
      assert.deepStrictEqual(ids(mine, viewOf({ type: "created", id: 1 })), [2]);
      assert.deepStrictEqual(ids(mine, viewOf({ type: "project", id: 0 })), [1]);
      assert.deepStrictEqual(ids(mine, viewOf({ type: "cycle", id: 2 })), [2]);
    });

    it("should return at most 1,000 ids", () => {
      const many = withIssues(Array.from({ length: 1_200 }, (_, id) => issue(id)));
      assert.strictEqual(ids(many, all()).length, 1_000);
    });
  });

  it("should filter", () => {
    const state = withIssues([
      issue(1, { assignee: null, labels: [0], title: "Fix Login" }),
      issue(2, { assignee: 1, labels: [0, 1], status: DONE, title: "Speed up login" }),
      issue(3, { assignee: 0, project: 0, priority: 1, team: 1, title: "Fix search" }),
    ]);
    const matching = (changes: Partial<ViewSpec>) =>
      ids(state, all({ groupBy: "none", orderBy: "title", ...changes })).sort();
    assert.deepStrictEqual(matching({ filters: { assignee: [null] } }), [1]);
    assert.deepStrictEqual(matching({ filters: { assignee: [null, 1] } }), [1, 2]);
    assert.deepStrictEqual(matching({ filters: { assignee: [], status: [] } }), [1, 2, 3]);
    assert.deepStrictEqual(matching({ filters: { label: [1] } }), [2]);
    assert.deepStrictEqual(matching({ filters: { label: [0], status: [TODO] } }), [1]);
    assert.deepStrictEqual(matching({ filters: { priority: [1] } }), [3]);
    assert.deepStrictEqual(matching({ filters: { project: [null] } }), [1, 2]);
    assert.deepStrictEqual(matching({ query: " LOGIN  fix " }), [1]);
    assert.deepStrictEqual(matching({ query: "eng-2" }), [2]);
    assert.deepStrictEqual(matching({ query: "des- search" }), [3]);
  });

  it("should group in a fixed order", () => {
    const state = withIssues([
      issue(1, { priority: 0, labels: [0, 1], cycle: 0 }),
      issue(2, { priority: 4, assignee: 0, labels: [1], cycle: 1 }),
      issue(3, { priority: 1, assignee: 1, project: 0 }),
    ]);
    const by = (groupBy: ViewSpec["groupBy"], scope: ViewSpec["scope"] = { type: "all" }) =>
      rows(state, viewOf(scope, { groupBy }));
    assert.deepStrictEqual(by("priority"), ["Urgent 1", 3, "Low 1", 2, "No priority 1", 1]);
    assert.deepStrictEqual(by("assignee"), ["Adam 1", 3, "Zoe 1", 2, "Unassigned 1", 1]);
    assert.deepStrictEqual(by("project"), ["Search 1", 3, "No project 2", 2, 1]);
    assert.deepStrictEqual(by("label"), ["Label 2 1", 2, "Label 10 1", 1, "No label 1", 3]);
    assert.deepStrictEqual(by("cycle", { type: "team", id: 0 }), [
      "Cycle 2 1",
      2,
      "Cycle 1 1",
      1,
      "No cycle 1",
      3,
    ]);
    assert.strictEqual(by("cycle")[0], "ENG Cycle 2 1");
    assert.deepStrictEqual(by("none"), [3, 2, 1]);
  });

  it("should order issues, with ties by id", () => {
    const state = withIssues([
      issue(1, { title: "b", points: 2, dueDate: null, priority: 0 }),
      issue(2, { title: "a", points: 8, dueDate: NOW + 2 * DAY, createdAt: NOW - DAY }),
      issue(3, { title: "B", points: 2, dueDate: NOW + DAY, updatedAt: NOW }),
      issue(4, { title: "a", points: 1, dueDate: null, priority: 1 }),
    ]);
    const by = (orderBy: ViewSpec["orderBy"]) => ids(state, all({ groupBy: "none", orderBy }));
    assert.deepStrictEqual(by("priority"), [4, 3, 2, 1]);
    assert.deepStrictEqual(by("updated"), [3, 1, 2, 4]);
    assert.deepStrictEqual(by("created"), [2, 1, 3, 4]);
    assert.deepStrictEqual(by("due"), [3, 2, 1, 4]);
    assert.deepStrictEqual(by("points"), [2, 1, 3, 4]);
    assert.deepStrictEqual(by("title"), [2, 4, 1, 3]);
  });

  it("should fill boards", () => {
    const state = withIssues([
      issue(1, { status: DONE, priority: 4 }),
      issue(2, { status: DONE, priority: 1 }),
      issue(3, { status: DONE, priority: 2 }),
      issue(4, { status: BACKLOG, assignee: 1 }),
    ]);
    const board = select("board", state, all({ layout: "board" }), 2);
    assert.deepStrictEqual(
      board.map((column) => column.name),
      STATUSES
    );
    assert.deepStrictEqual(board[DONE], { key: "4", name: "Done", count: 3, ids: [2, 3] });
    assert.deepStrictEqual(board[IN_REVIEW]!.ids, []);
    assert.deepStrictEqual(
      select("board", state, all({ layout: "board", groupBy: "assignee" }), 1).map(
        ({ key, count, ids }) => [key, count, ids]
      ),
      [
        ["1", 1, [4]],
        ["none", 3, [2]],
      ]
    );
  });

  it("should describe an issue and its relations", () => {
    const state = withIssues([
      issue(1),
      issue(2, { parent: 1, status: DONE }),
      issue(3, { parent: 1, blockedBy: 1 }),
      issue(4, { parent: 1, status: CANCELED, blockedBy: 2 }),
    ]);
    const row = select("issueRow", state, 1)!;
    assert.deepStrictEqual([row.key, row.subIssues, row.blocked], [
      "ENG-1",
      { done: 1, total: 2 },
      false,
    ]);
    assert.strictEqual(select("issueRow", state, 2)!.subIssues, null);
    assert.strictEqual(select("issueRow", state, 3)!.blocked, true);
    assert.strictEqual(select("issueRow", state, 4)!.blocked, false);

    const detail = select("issueDetail", state, 1)!;
    assert.deepStrictEqual(detail.children.map((child) => child.key), ["ENG-2", "ENG-3", "ENG-4"]);
    assert.deepStrictEqual(detail.blocks.map((other) => other.id), [3]);
    assert.strictEqual(select("issueDetail", state, 3)!.parentRef!.id, 1);
    assert.strictEqual(select("issueDetail", state, 3)!.blockedByRef!.id, 1);
  });

  it("should merge comments and activity by time", () => {
    const comment = { issue: 1, author: 0, body: "" };
    const activity = { issue: 1, actor: 0, field: "status", from: 1, to: 2 } as const;
    const state = withIssues([issue(1)], {
      commentsByIssue: {
        1: [
          { ...comment, id: 7, createdAt: 10 },
          { ...comment, id: 8, createdAt: 30 },
        ],
      },
      activityByIssue: { 1: [{ ...activity, id: "a", at: 20 }] },
    });
    assert.deepStrictEqual(
      select("timeline", state, 1).map((entry) => [entry.kind, entry.id]),
      [
        ["comment", 7],
        ["activity", "a"],
        ["comment", 8],
      ]
    );
  });

  it("should search open issues first, after an exact identifier", () => {
    const state = withIssues([
      issue(1, { title: "Login ENG-12", status: DONE }),
      issue(2, { title: "Fix login" }),
      issue(3, { title: "Login page" }),
      issue(12, { title: "Other", status: DONE }),
    ]);
    const found = (query: string, limit = 9) =>
      select("search", state, query, limit).map((ref) => ref.id);
    assert.deepStrictEqual(found("login"), [3, 2, 1]);
    assert.deepStrictEqual(found("login", 1), [3]);
    assert.deepStrictEqual(found(" eng-12 "), [12, 1]);
    assert.deepStrictEqual(found("  "), []);
  });

  it("should count for the sidebar", () => {
    const view = { id: "v", name: "Mine", view: all() };
    const read = { issue: 1, actor: 1, at: NOW, kind: "comment" } as const;
    const state = withIssues([issue(1, { assignee: ME }), issue(2, { assignee: ME, status: DONE })], {
      notifications: [
        { ...read, id: "a", read: false },
        { ...read, id: "b", read: true, issue: 99 },
      ],
      savedViews: [view],
      favorites: [
        { kind: "team", id: 1 },
        { kind: "view", id: "v" },
        { kind: "issue", id: 1 },
        { kind: "project", id: 99 },
      ],
      undo: [
        { label: "first", before: [] },
        { label: "last", before: [] },
      ],
    });
    const sidebar = select("sidebar", state);
    assert.deepStrictEqual(sidebar.open, { 0: 1, 1: 0 });
    assert.deepStrictEqual([sidebar.unread, sidebar.assigned, sidebar.undo], [1, 1, "last"]);
    assert.deepStrictEqual(
      sidebar.favorites.map((favorite) => favorite.name),
      ["Design", "Mine", "ENG-1 Issue 1"]
    );
    assert.deepStrictEqual(
      select("inbox", state).map(({ ref }) => ref?.key ?? null),
      ["ENG-1", null]
    );
  });

  it("should measure projects and cycles", () => {
    const state = withIssues([
      issue(1, { project: 0, cycle: 1, points: 5, status: DONE, completedAt: NOW - 3 * DAY }),
      issue(2, { project: 0, cycle: 1, points: 3, status: IN_REVIEW, createdAt: NOW - 1.5 * DAY }),
      issue(3, { project: 0, cycle: 1, points: 8, status: CANCELED }),
      // Finished while the demo runs.
      issue(4, { cycle: 1, points: 2, status: DONE, completedAt: NOW + DAY }),
    ]);
    const progress = { done: 1, total: 2, started: 1 };
    assert.deepStrictEqual(select("project", state, 0)!.progress, progress);
    assert.deepStrictEqual(select("projects", state, 0).map((p) => p.progress), [progress]);
    assert.deepStrictEqual(select("projects", state, null).map((p) => p.id), [0, 1]);
    assert.deepStrictEqual(
      select("cycles", state, 0).map((c) => c.state),
      ["past", "current", "upcoming"]
    );

    const cycle = select("cycle", state, 1)!;
    assert.deepStrictEqual(cycle.progress, { done: 7, total: 10, started: 3 });
    assert.strictEqual(cycle.burnup.length, 7);
    assert.deepStrictEqual(cycle.burnup.slice(-4), [
      { at: NOW - 4 * DAY, scope: 7, done: 5 },
      { at: NOW - 3 * DAY, scope: 7, done: 5 },
      { at: NOW - 2 * DAY, scope: 10, done: 5 },
      { at: NOW - DAY, scope: 10, done: 7 },
    ]);
    assert.strictEqual(cycle.burnup[0]!.done, 0);
    assert.strictEqual(select("cycle", state, 0)!.burnup.length, 14);
    assert.deepStrictEqual(select("cycle", state, 2)!.burnup, []);
  });

  it("should give insights", () => {
    const state = withIssues([
      issue(1, { assignee: 1, createdAt: NOW + 1 }),
      issue(2, { assignee: 1, createdAt: NOW - 8 * DAY, priority: 0 }),
      issue(3, { assignee: 0, team: 1 }),
      issue(4, { status: DONE, createdAt: NOW - 10 * DAY, completedAt: NOW - 8 * DAY }),
      issue(5, { status: DONE, createdAt: NOW - 100 * DAY, completedAt: NOW - 96 * DAY }),
      issue(6, { status: DONE, createdAt: NOW - 5 * DAY, completedAt: NOW - DAY }),
    ]);
    const insights = select("insights", state, 0);
    assert.strictEqual(insights.open, 2);
    assert.strictEqual(insights.weekly.length, 12);
    assert.deepStrictEqual(insights.weekly.slice(-2), [
      { at: NOW - 14 * DAY, created: 2, completed: 1 },
      { at: NOW - 7 * DAY, created: 2, completed: 1 },
    ]);
    assert.strictEqual(insights.byStatus[DONE]!.count, 3);
    assert.deepStrictEqual(insights.byPriority[4], { key: "0", name: "No priority", count: 1 });
    assert.deepStrictEqual(insights.byAssignee, [{ key: "1", name: "Adam", count: 2 }]);
    assert.strictEqual(insights.cycleDays, 3);
    assert.strictEqual(select("insights", state, null).open, 3);
  });

  it("should survive references to missing records", () => {
    const gone = 99;
    const refs = { team: gone, assignee: gone, project: gone, cycle: gone, labels: [gone] };
    const state = withIssues([issue(1, { ...refs, parent: gone, blockedBy: gone })]);
    for (const groupBy of ["assignee", "project", "cycle", "label"] as const) {
      assert.deepStrictEqual(rows(state, all({ groupBy })), ["Unknown 1", 1]);
    }
    assert.deepStrictEqual(ids(state, all({ query: "issue" })), [1]);
    assert.strictEqual(select("issueRow", state, 1)!.blocked, false);
    assert.strictEqual(select("issueDetail", state, 1)!.parentRef, null);
    assert.strictEqual(select("search", state, "issue", 5).length, 1);
    assert.strictEqual(select("insights", state, null).byAssignee[0]!.name, "Unknown");
  });

  it("should return the same reference until something relevant changes", () => {
    const before = withIssues([
      issue(1, { assignee: ME, project: 0, cycle: 1 }),
      issue(2, { parent: 1 }),
      issue(3, { team: 1 }),
    ]);
    const eng = () => viewOf({ type: "team", id: 0 });
    const des = () => viewOf({ type: "team", id: 1 });
    const read = (state: RootState) => ({
      eng: select("issueList", state, eng(), 0, 20),
      scrolled: select("issueList", state, eng(), 1, 20),
      ids: select("issueIds", state, eng()),
      board: select("board", state, eng(), 5),
      row: select("issueRow", state, 1),
      detail: select("issueDetail", state, 1),
      timeline: select("timeline", state, 1),
      search: select("search", state, "eng", 5),
      project: select("project", state, 0),
      projects: select("projects", state, 0),
      cycle: select("cycle", state, 1),
      cycles: select("cycles", state, 0),
      insights: select("insights", state, 0),
      sidebar: select("sidebar", state),
      inbox: select("inbox", state),
      status: select("status", state),
      directory: select("directory", state),
      des: select("issueList", state, des(), 0, 20),
      desRow: select("issueRow", state, 3),
    });
    const first = read(before);
    // A teammate starts an issue of the other team.
    const second = read(change(before, 3, { status: IN_PROGRESS }));
    for (const name of Object.keys(first) as (keyof typeof first)[]) {
      const same = first[name] === second[name];
      assert.strictEqual(same, name !== "des" && name !== "desRow", name);
    }
  });
});
