import * as assert from "assert";
import "mocha";
import * as nodeModule from "module";
import type { Route } from "../demo/workspace/ui/route";

// Node cannot see the named exports of the CommonJS build that the toolkit's package.json points to.
const hooks = `export const resolve = async (name, context, next) =>
  name === "@reduxjs/toolkit" && context.parentURL.includes("/demo/workspace/")
    ? { ...(await next(name + "/dist/redux-toolkit.esm.js", context)), format: "module" }
    : next(name, context);`;
(nodeModule as any).register(`data:text/javascript,${encodeURIComponent(hooks)}`);
const { viewOf } = await import("../demo/workspace/contract");
const { href, parse } = await import("../demo/workspace/ui/route");

describe("workspace routes", () => {
  it("should survive the URL", () => {
    const routes: Route[] = [
      { page: "inbox" },
      { page: "issue", id: 299_999 },
      { page: "project", id: 0 },
      { page: "projects", team: null },
      { page: "insights", team: 0 },
      { page: "cycles", team: 3 },
      { page: "issues", view: viewOf({ type: "all" }) },
      {
        page: "issues",
        view: viewOf(
          { type: "team", id: 3 },
          {
            layout: "board",
            query: "50% a+b & c#d?é",
            filters: { status: [0, 1], assignee: [null, 0], project: [7], label: [2], priority: [0] },
            groupBy: "assignee",
            orderBy: "due",
            collapsed: ["none", "4"],
          }
        ),
      },
    ];
    for (const route of routes) assert.deepStrictEqual(parse(href(route)), route);
  });

  it("should open something for a malformed hash", () => {
    const start = parse("");
    assert.strictEqual(start.page, "issues");
    for (const hash of ["#", "#/nope", "#/issue/x", "#/issue/-1", "#/issues/team", "#/issues/bad/1?q=%"]) {
      assert.deepStrictEqual(parse(hash), start);
    }
    assert.deepStrictEqual(parse("#/issues/all?q=%E0%A4%A&status=9,x,1&group=no&layout=grid"), {
      page: "issues",
      view: viewOf({ type: "all" }, { query: "\uFFFD%A", filters: { status: [1] } }),
    });
  });
});
