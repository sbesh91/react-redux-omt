import * as assert from "assert";
import "mocha";
import { createWorkspace } from "../bench/apps/workspace.data";

describe("benchmark workspace", () => {
  const data = createWorkspace(5_000);

  it("should be the same every time", () => {
    assert.deepStrictEqual(createWorkspace(5_000), data);
  });

  it("should only refer to records that exist", () => {
    for (const { id, team, assignee, project, cycle, labels, parent, blockedBy } of data.issues) {
      if (assignee !== null) assert.strictEqual(data.people[assignee]!.team, team);
      if (project !== null) assert.strictEqual(data.projects[project]!.team, team);
      if (cycle !== null) assert.strictEqual(data.cycles[cycle]!.team, team);
      labels.forEach((label) => assert.ok(data.labels[label]));
      for (const other of [parent, blockedBy]) {
        if (other !== null) assert.ok(other < id && data.issues[other]!.team === team);
      }
    }
    data.comments.forEach((c) => assert.ok(data.issues[c.issue] && data.people[c.author]));
  });
});
