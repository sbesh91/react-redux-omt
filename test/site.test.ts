import * as assert from "assert";
import { readFileSync } from "fs";
import "mocha";

const site = readFileSync("site/index.html", "utf8");
const results = readFileSync("bench/RESULTS.md", "utf8");

describe("marketing site", () => {
  it("should show the numbers in bench/RESULTS.md", () => {
    const rows = [
      ...site.matchAll(
        /data-bench="([^"]+)"><th[^>]*>[^<]*<\/th><td>([^<]+)<\/td><td>([^<]+)<\/td><td>([^<]+)<\/td><td>([^<]+)</g
      ),
    ];
    assert.equal(rows.length, site.match(/data-bench=/g)?.length);
    for (const [, name, size, main, worker, less] of rows) {
      const section = results.split(`\n### ${name}\n`)[1]?.split("\n### ")[0];
      const verdict = less === "tie" ? "tie" : `worker, ${less}`;
      const row = `| ${size} | ${main} → ${worker} | ${verdict} |`;
      assert.ok(section?.includes(row), `${name} has no row "${row}"`);
    }

    // The bars at the top draw the workspace-load row.
    const load = rows.find(([, name]) => name === "workspace-load")!;
    const bars = [...site.matchAll(/style="--ms:([^"]+)"/g)].map((m) => m[1]);
    assert.deepEqual(bars, [load[3], load[4]]);
    for (const ms of bars) assert.ok(site.includes(`${ms} ms of main thread work`));
  });
});
