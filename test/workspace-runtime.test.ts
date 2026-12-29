import * as assert from "assert";
import "mocha";
import { record } from "../demo/workspace/runtime/journal";

type Journal = Parameters<typeof record>[0];
const patch = (id: number) => ({ id, changes: { status: 1 }, actor: 1, at: id });
const create = (id: number) => ({ issue: { id, title: "New", team: 0 }, actor: 1, at: id });
const comment = (id: number) => ({ id, issue: 1, author: 1, body: "Hi", createdAt: id });
const sync = (created: number[], issues: number[], comments: number[]) => ({
  type: "workspace/synced",
  payload: {
    created: created.map(create),
    issues: issues.map(patch),
    comments: comments.map(comment),
  },
});
const own = (type: string) => ({ type: `workspace/${type}` });

const recorded = (actions: Journal) => {
  const journal: Journal = [];
  actions.forEach((action) => record(journal, action));
  return journal;
};

describe("workspace journal", () => {
  it("should merge teammates' updates in a row", () => {
    assert.deepStrictEqual(
      recorded([sync([9], [1], []), sync([], [2, 1], []), sync([], [3], [4]), sync([], [], [5])]),
      [sync([9], [1, 2, 1, 3], [4, 5])]
    );
  });

  it("should not merge updates that would then apply in another order", () => {
    const afterComment = [sync([], [1], [2]), sync([], [3], [])];
    const afterChange = [sync([], [1], []), sync([4], [], [])];
    assert.deepStrictEqual(recorded(afterComment), afterComment);
    assert.deepStrictEqual(recorded(afterChange), afterChange);
  });

  it("should keep the page's other actions apart and in place", () => {
    const actions = [sync([], [1], []), own("issuesChanged"), sync([], [2], []), own("undone"), own("undone")];
    assert.deepStrictEqual(recorded(actions), actions);
  });

  it("should not change the actions it was given", () => {
    const first = sync([], [1], []);
    recorded([first, sync([], [2], [])]);
    assert.deepStrictEqual(first, sync([], [1], []));
  });
});
