import * as assert from "assert";
import "mocha";
import * as nodeModule from "module";
import type { Project } from "../demo/workspace/contract";
import { createDefaults, ROW, STEP, toggleFilter, viewKey, windowSize, windowStart } from "../demo/workspace/list/logic";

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
const { viewOf } = await import("../demo/workspace/contract");

describe("issue list logic", () => {
  it("requests windows that cover the viewport", () => {
    for (const height of [0, 600, 1_000, 1_440, 2_600]) {
      const count = windowSize(height);
      for (let top = 0; top < 5_000; top += 7) {
        const start = windowStart(top);
        assert.ok(start % STEP === 0 && start * ROW <= top);
        assert.ok((start + count) * ROW >= top + height);
      }
    }
  });

  it("gives new issues what they need to be in the view", () => {
    const projects = { 7: { id: 7, team: 3 } as Project };
    const view = viewOf(
      { type: "assigned", id: 0 },
      { groupBy: "project", filters: { status: [2], priority: [1, 2] } }
    );
    assert.deepStrictEqual(createDefaults(view, projects, "7"), {
      status: 2,
      project: 7,
      assignee: 0,
      team: 3,
    });
    assert.strictEqual(createDefaults(view, projects, "none").project, null);
  });

  it("toggles filter values, and drops empty filters", () => {
    const some = toggleFilter({}, "assignee", null);
    assert.deepStrictEqual(some, { assignee: [null] });
    assert.deepStrictEqual(toggleFilter(some, "assignee", null), {});
  });

  it("treats a collapsed group as the same view", () => {
    const view = viewOf({ type: "all" });
    assert.strictEqual(viewKey({ ...view, collapsed: ["4"], layout: "board" }), viewKey(view));
    assert.notStrictEqual(viewKey({ ...view, query: "a" }), viewKey(view));
  });
});
