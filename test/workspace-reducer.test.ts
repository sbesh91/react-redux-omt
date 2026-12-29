import * as assert from "assert";
import "mocha";
import * as nodeModule from "module";
import type { AnyAction } from "@reduxjs/toolkit";
import type { Issue, IssueChanges, WorkspaceState } from "../demo/workspace/contract";

// Node cannot see the named exports of the CommonJS build that the toolkit's package.json points to.
const hooks = `export const resolve = async (name, context, next) =>
  name === "@reduxjs/toolkit" && context.parentURL.includes("/demo/workspace/")
    ? { ...(await next(name + "/dist/redux-toolkit.esm.js", context)), format: "module" }
    : next(name, context);`;
(nodeModule as any).register(`data:text/javascript,${encodeURIComponent(hooks)}`);

const actions = await import("../demo/workspace/contract");
const { createSeed } = await import("../demo/workspace/state/seed");
const { workspace } = await import("../demo/workspace/state/reducer");
const { DONE, ME, NOW } = actions;

const seed = createSeed(3_000);
const start = workspace(undefined, actions.loaded(seed));
const MATE = 1;
const at = NOW + 1_000;

const run = (state: WorkspaceState, ...list: AnyAction[]) => list.reduce(workspace, state);
const change = (ids: number[], changes: IssueChanges) =>
  actions.issuesChanged({ ids, changes, at, actor: ME });
const create = (id: number, fields: Partial<Issue> = {}) =>
  actions.issueCreated({ issue: { title: "New", team: 0, ...fields, id }, at, actor: ME });
const sync = (payload: Partial<ReturnType<typeof actions.synced>["payload"]>) =>
  actions.synced({ issues: [], created: [], comments: [], ...payload });
const patch = (id: number, changes: IssueChanges, actor = MATE) =>
  sync({ issues: [{ id, changes, actor, at }] });
const comment = (issue: number, author = MATE) => ({
  id: 90_000,
  issue,
  author,
  body: "Hello",
  createdAt: at,
});
/** Everything that undo restores. */
const content = ({ revision, undo, ...rest }: WorkspaceState) => {
  const { numbers, nextId, ...visible } = rest as any;
  return visible;
};
const issueWhere = (test: (issue: Issue) => boolean) => seed.issues.find(test)!;

describe("workspace seed", () => {
  it("should be the same every time", () => {
    assert.deepStrictEqual(createSeed(3_000), seed);
  });

  it("should name everything distinctly", () => {
    for (const rows of [seed.people, seed.teams, seed.projects, seed.labels]) {
      assert.strictEqual(new Set(rows.map((r) => r.name)).size, rows.length);
      rows.forEach((r) => assert.match(`${r.name} ${r.color}`, /^\w[^#]*\w #[\da-f]{6}$/));
      rows.forEach((r) => assert.doesNotMatch(r.name, /undefined/));
    }
    assert.strictEqual(new Set(seed.teams.map((t) => t.key)).size, 40);
    seed.teams.forEach((t) => assert.match(t.key, /^[A-Z][A-Z0-9]{1,3}$/));
  });

  it("should number the issues of each team from 1", () => {
    const numbers: number[] = [];
    for (const { team, number } of seed.issues) {
      assert.strictEqual(number, (numbers[team] ?? 0) + 1);
      numbers[team] = number;
    }
  });

  it("should have consistent issues", () => {
    for (const issue of seed.issues) {
      assert.strictEqual(issue.completedAt !== null, issue.status === DONE);
      if (issue.assignee !== null) assert.strictEqual(seed.people[issue.assignee]!.team, issue.team);
      if (issue.cycle !== null) assert.strictEqual(seed.cycles[issue.cycle]!.team, issue.team);
    }
    assert.ok(seed.issues.some((issue) => issue.priority === 0));
    assert.ok(seed.issues.some((issue) => issue.dueDate !== null));
    seed.comments.forEach((c) => assert.ok(seed.issues[c.issue]));
  });

  it("should have a current and upcoming cycles in every team", () => {
    for (const { id } of seed.teams) {
      const cycles = seed.cycles.filter((c) => c.team === id);
      assert.strictEqual(cycles.filter((c) => c.start <= NOW && c.end >= NOW).length, 1);
      assert.strictEqual(cycles.filter((c) => c.start > NOW).length, 2);
    }
    seed.cycles.forEach((cycle, id) => assert.strictEqual(cycle.id, id));
  });

  it("should notify about issues that are assigned to ME, newest first", () => {
    assert.strictEqual(seed.notifications.length, 25);
    seed.notifications.forEach(({ issue, actor, at: time }, i) => {
      assert.strictEqual(seed.issues[issue]!.assignee, ME);
      assert.notStrictEqual(actor, ME);
      assert.ok(time <= (seed.notifications[i - 1]?.at ?? NOW));
    });
  });

  it("should work for a tiny workspace", () => {
    assert.strictEqual(createSeed(5).issues.length, 5);
  });
});

describe("workspace reducer", () => {
  before(() => {
    // Any mutation of the shared state fails the test that caused it.
    for (const value of Object.values(start)) {
      Object.freeze(value);
      if (typeof value === "object") Object.values(value).forEach(Object.freeze);
    }
  });

  it("should load, and count only the page's actions", () => {
    assert.strictEqual(start.phase, "ready");
    assert.strictEqual(start.revision, 0);
    assert.strictEqual(start.commentCount, seed.comments.length);
    assert.strictEqual(start.favorites.length, 2);
    assert.strictEqual(workspace(start, { type: "other" }), start);
    assert.strictEqual(run(start, change([-1], { status: 1 }), sync({})).revision, 2);
    const state = run(start, change([1], { title: "x" }), actions.loading({ size: 10 }));
    assert.strictEqual(state.phase, "loading");
    assert.deepStrictEqual(state.issues, {});
    assert.deepStrictEqual(run(state, actions.loaded(seed)), start);
  });

  it("should create issues with the next number of the team", () => {
    const last = Math.max(...seed.issues.filter((i) => i.team === 0).map((i) => i.number));
    const state = run(start, create(5_000), create(5_001, { status: DONE, parent: 5_000 }));
    assert.strictEqual(state.issues[5_000]!.number, last + 1);
    assert.strictEqual(state.issues[5_001]!.number, last + 2);
    assert.strictEqual(state.issues[5_001]!.parent, 5_000);
    assert.strictEqual(state.issues[5_001]!.completedAt, at);
    assert.deepStrictEqual(
      Object.keys(state.issues[5_000]!).sort(),
      Object.keys(seed.issues[0]!).sort()
    );
    assert.strictEqual(state.activityByIssue[5_000]![0]!.field, "created");
    // A number is never given out twice, or undoing the deletion would bring back a second one.
    const after = run(state, actions.issuesDeleted({ ids: [5_001] }), create(5_002));
    assert.strictEqual(after.issues[5_002]!.number, last + 3);
    // An existing id or an unknown team creates nothing.
    assert.strictEqual(run(start, create(1), create(5_000, { team: 99 })).undo.length, 0);
  });

  it("should change issues, and record how", () => {
    const { id, status } = issueWhere((i) => i.status < DONE);
    const done = run(start, change([id], { status: DONE, title: "Renamed" }));
    assert.strictEqual(done.issues[id]!.completedAt, at);
    assert.strictEqual(done.issues[id]!.updatedAt, at);
    assert.deepStrictEqual(
      done.activityByIssue[id]!.map(({ field, from, to }) => ({ field, from, to })),
      [
        { field: "title", from: seed.issues[id]!.title, to: "Renamed" },
        { field: "status", from: status, to: DONE },
      ]
    );
    assert.strictEqual(run(done, change([id], { status: 1 })).issues[id]!.completedAt, null);
  });

  it("should skip issues that are missing or stay the same", () => {
    const { id, labels, status } = issueWhere((i) => i.labels.length > 1);
    const state = run(start, change([id, 99_999], { labels: [...labels], status }));
    assert.strictEqual(state.issues, start.issues);
    assert.strictEqual(state.undo.length, 0);
    const other = issueWhere((i) => i.status !== status);
    const both = run(start, change([id, other.id], { status }));
    assert.deepStrictEqual(both.undo[0]!.before, [{ id: other.id, issue: other }]);
  });

  it("should not let an issue become its own parent or blocker", () => {
    const state = run(
      start,
      create(5_000),
      create(5_001, { parent: 5_000 }),
      create(5_002, { parent: 5_001 }),
      create(5_003, { parent: 5_003, blockedBy: 5_003 })
    );
    assert.strictEqual(state.issues[5_003]!.parent, null);
    assert.strictEqual(state.issues[5_003]!.blockedBy, null);
    const refused = [
      change([5_000], { parent: 5_000 }),
      change([5_000], { parent: 5_002 }),
      change([5_000], { blockedBy: 5_000 }),
      change([5_000], { parent: 99_999 }),
      patch(5_000, { parent: 5_001 }),
    ];
    assert.strictEqual(run(state, ...refused).issues, state.issues);
    const moved = run(state, change([5_000, 5_003], { parent: 5_003 }));
    assert.strictEqual(moved.issues[5_000]!.parent, 5_003);
    assert.strictEqual(moved.issues[5_003]!.parent, null);
  });

  it("should not put an issue into another team's cycle", () => {
    const other = seed.cycles.find((c) => c.team === 1)!.id;
    const state = run(start, create(5_000, { cycle: other }), change([5_000], { cycle: other }));
    assert.strictEqual(state.issues[5_000]!.cycle, null);
  });

  it("should undo changes and creations exactly", () => {
    const states = [
      change([1, 2, 3], { status: DONE, assignee: ME }),
      create(5_000, { parent: 1 }),
      change([5_000, 1], { priority: 1 }),
      change([2], { parent: 5_000 }),
    ].reduce((all, action) => [...all, workspace(all[all.length - 1]!, action)], [start]);
    let state = states.pop()!;
    while (states.length) {
      state = run(state, actions.undone());
      assert.deepStrictEqual(content(state), content(states.pop()!));
    }
    assert.strictEqual(state.revision, 8);
    assert.deepStrictEqual(content(run(state, actions.undone())), content(start));
  });

  it("should keep what teammates changed when undoing", () => {
    const [issue, child] = seed.issues.filter((i) => i.status < DONE && i.blockedBy === null);
    const { id } = issue!;
    const edited = run(
      start,
      change([id], { title: "Mine", status: DONE }),
      patch(id, { priority: 0, assignee: 7 }),
      actions.undone()
    );
    const { title, status, completedAt, priority, assignee } = edited.issues[id]!;
    assert.deepStrictEqual(
      { title, status, completedAt, priority, assignee },
      { title: issue!.title, status: issue!.status, completedAt: null, priority: 0, assignee: 7 }
    );
    const restored = run(
      start,
      change([child!.id], { blockedBy: id }),
      actions.issuesDeleted({ ids: [id] }),
      patch(child!.id, { status: DONE }),
      actions.undone()
    );
    assert.strictEqual(restored.issues[child!.id]!.blockedBy, id);
    assert.strictEqual(restored.issues[child!.id]!.status, DONE);
  });

  it("should keep 50 undo steps", () => {
    const changes = Array.from({ length: 60 }, (_, i) => change([1], { title: `Title ${i}` }));
    const state = run(start, ...changes, ...changes.map(() => actions.undone()));
    assert.strictEqual(state.issues[1]!.title, "Title 9");
  });

  it("should not create a parent cycle by undoing", () => {
    const state = run(
      start,
      create(5_000),
      create(5_001, { parent: 5_000 }),
      change([5_001], { parent: null }),
      patch(5_000, { parent: 5_001 }),
      actions.undone()
    );
    assert.strictEqual(state.issues[5_000]!.parent, 5_001);
    assert.strictEqual(state.issues[5_001]!.parent, null);
  });

  it("should delete everything that refers to an issue, and undo that", () => {
    const { issue: id } = seed.notifications[0]!;
    const state = run(
      start,
      create(5_000, { parent: id, blockedBy: id }),
      create(5_001, { blockedBy: id }),
      create(5_002, { parent: 5_001 }),
      change([id], { priority: 3, title: "Renamed" }),
      actions.commentAdded(comment(id)),
      actions.favoriteToggled({ kind: "issue", id }),
      actions.favoriteToggled({ kind: "team", id: 3 })
    );
    const deleted = run(state, actions.issuesDeleted({ ids: [id, 5_001, id, 99_999] }));
    assert.ok(!(id in deleted.issues) && !(5_001 in deleted.issues));
    for (const issue of Object.values(deleted.issues)) {
      assert.ok(issue.parent !== id && issue.blockedBy !== id && issue.parent !== 5_001);
    }
    assert.ok(!(id in deleted.commentsByIssue) && !(id in deleted.activityByIssue));
    assert.strictEqual(
      deleted.commentCount,
      Object.values(deleted.commentsByIssue).reduce((n, list) => n + list.length, 0)
    );
    assert.ok(deleted.notifications.every((n) => n.issue !== id));
    assert.strictEqual(deleted.favorites.length, 3);
    assert.strictEqual(deleted.undo[deleted.undo.length - 1]!.label, "Delete 2 issues");
    assert.deepStrictEqual(content(run(deleted, actions.undone())), content(state));
  });

  it("should add comments to issues that exist", () => {
    const state = run(start, actions.commentAdded(comment(1)), actions.commentAdded(comment(-1)));
    assert.strictEqual(state.commentCount, start.commentCount + 1);
    assert.deepStrictEqual(state.commentsByIssue[1]!.slice(-1), [comment(1)]);
  });

  it("should mark notifications as read and unread", () => {
    const { id } = start.notifications[0]!;
    const read = run(start, actions.notificationsRead({ ids: "all", read: true }));
    assert.ok(read.notifications.every((n) => n.read));
    const one = run(read, actions.notificationsRead({ ids: [id], read: false }));
    assert.deepStrictEqual(one.notifications.filter((n) => !n.read).map((n) => n.id), [id]);
  });

  it("should keep views, favorites, and projects", () => {
    const view = { id: "v", name: "Mine", view: actions.viewOf({ type: "all" }) };
    const favorite = { kind: "view", id: "v" } as const;
    const saved = run(
      start,
      actions.viewSaved(view),
      actions.viewSaved({ ...view, name: "Ours" }),
      actions.favoriteToggled(favorite)
    );
    assert.deepStrictEqual(saved.savedViews, [{ ...view, name: "Ours" }]);
    assert.deepStrictEqual(saved.favorites, [...start.favorites, favorite]);
    const toggled = run(saved, actions.favoriteToggled(favorite));
    assert.deepStrictEqual(toggled.favorites, start.favorites);
    const removed = run(saved, actions.viewDeleted("v"));
    assert.deepStrictEqual(content(removed), content(start));
    const project = { ...seed.projects[0]!, id: 7_000 };
    assert.strictEqual(run(start, actions.projectCreated(project)).projects[7_000], project);
  });

  it("should notify ME of what teammates do, without an undo step", () => {
    const { id: other } = issueWhere((i) => i.assignee !== ME && i.status !== 1);
    const newest = (state: WorkspaceState) =>
      state.notifications
        .slice(0, state.notifications.length - start.notifications.length)
        .map(({ kind, issue }) => ({ kind, issue }));

    const quiet = run(start, patch(other, { status: 1 }), sync({ comments: [comment(other)] }));
    assert.strictEqual(quiet.issues[other]!.status, 1);
    assert.deepStrictEqual(newest(quiet), []);

    const state = run(
      quiet,
      patch(other, { assignee: ME }),
      patch(other, { status: 2 }),
      patch(other, { status: 3 }, ME),
      patch(99_999, { status: 3 }),
      sync({
        comments: [comment(other), { ...comment(other), author: ME }, comment(5_000)],
        created: [{ issue: { id: 5_000, title: "x", team: 0, assignee: ME }, actor: MATE, at }],
      })
    );
    assert.deepStrictEqual(newest(state), [
      { kind: "comment", issue: 5_000 },
      { kind: "comment", issue: other },
      { kind: "assigned", issue: 5_000 },
      { kind: "status", issue: other },
      { kind: "assigned", issue: other },
    ]);
    assert.strictEqual(new Set(state.notifications.map((n) => n.id)).size, 30);
    assert.strictEqual(state.undo.length, 0);

    const many = Array.from({ length: 300 }, () => comment(other));
    assert.strictEqual(run(state, sync({ comments: many })).notifications.length, 200);
  });

  it("should replay a batch like one action at a time", () => {
    const list: AnyAction[] = [];
    for (let i = 0; i < 400; i++) {
      list.push(
        create(5_000 + i, { parent: i, blockedBy: i + 1, assignee: i % 2 ? ME : MATE }),
        change([i, i + 1, 5_000 + i], { status: i % 6, parent: (i * 7) % 3_000 }),
        patch(5_000 + i, { status: (i + 1) % 6 }),
        actions.commentAdded(comment(i + 2))
      );
      if (i % 3 === 0) list.push(actions.issuesDeleted({ ids: [i, i * 5, 5_000 + i - 1] }));
      if (i % 4 === 0) list.push(actions.undone());
      if (i % 6 === 0) list.push(actions.undone());
    }
    const issues = { ...start.issues };
    assert.deepStrictEqual(
      run(start, actions.replayed({ actions: list, revision: list.length })),
      run(start, ...list)
    );
    assert.deepStrictEqual(start.issues, issues);
  });

  it("should replay thousands of actions over a large workspace quickly", () => {
    const large = workspace(undefined, actions.loaded(createSeed(100_000)));
    const list = Array.from({ length: 5_000 }, (_, i) =>
      i % 3 === 0 ? actions.issuesDeleted({ ids: [i] }) : change([i * 11], { status: i % 6 })
    );
    const began = performance.now();
    run(large, actions.replayed({ actions: list, revision: 5_000 }));
    // Takes about 50 ms. Copying a table or scanning the issues per action takes many seconds.
    assert.ok(performance.now() - began < 1_500);
  }).timeout(10_000);
});
