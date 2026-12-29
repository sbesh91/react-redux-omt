import * as assert from "assert";
import "mocha";
import {
  addFrame,
  Bucket,
  busyShare,
  droppedFrames,
  fpsOf,
  percentile,
  refreshRate,
  tickStep,
} from "../demo/workspace/perf/metrics";

describe("workspace metrics", () => {
  it("should find percentiles by nearest rank", () => {
    assert.strictEqual(percentile([], 0.5), null);
    assert.strictEqual(percentile([30, 10, 20, 100], 0.5), 20);
    assert.strictEqual(percentile([30, 10, 20, 100], 0.95), 100);
    assert.strictEqual(percentile([7], 0), 7);
  });

  it("should spread a long frame over every bucket it covered", () => {
    const buckets: Bucket[] = [];
    for (let end = 20; end <= 1000; end += 20) addFrame(buckets, end, 20, "main", 0);
    assert.strictEqual(buckets.length, 10);
    assert.ok(Math.abs(fpsOf(buckets, 10, 1000)! - 50) < 1e-9);

    addFrame(buckets, 1500, 500, "worker", 24);
    assert.deepStrictEqual(
      buckets.slice(10).map((b) => [b.index, b.worst, b.mode, b.dropped]),
      [10, 11, 12, 13, 14].map((index) => [index, 500, "worker", 0])
    );
    assert.ok(Math.abs(fpsOf(buckets, 5, 1500)! - 2) < 1e-9);
  });

  it("should count dropped frames once, and keep only the window", () => {
    const buckets: Bucket[] = [];
    addFrame(buckets, 50, 16, "main", 0);
    addFrame(buckets, 100_050, 60_000, "main", 9);
    assert.strictEqual(buckets.length, 301);
    assert.strictEqual(buckets.reduce((sum, b) => sum + b.dropped, 0), 9);
    assert.strictEqual(fpsOf(buckets, 10, 200_000), null);
  });

  it("should detect the refresh rate, not the frame rate of a busy page", () => {
    const at = (hz: number, n = 120) => Array<number>(n).fill(1000 / hz);
    assert.strictEqual(refreshRate(at(60, 10), null), null);
    assert.strictEqual(refreshRate(at(120), null), 120);
    assert.strictEqual(refreshRate([...at(60, 60), ...at(30, 60)], null), 60);
    assert.strictEqual(refreshRate(at(60).map((ms, i) => ms * (2 + (i % 4))), 60), 60);
    assert.strictEqual(refreshRate(at(60), 120), 60);
    assert.strictEqual(droppedFrames(1000 / 60, 60), 0);
    assert.strictEqual(droppedFrames(50, 60), 2);
    assert.strictEqual(droppedFrames(50, null), 0);
  });

  it("should only count the part of a task inside the window", () => {
    const tasks = [
      { start: 0, ms: 150 },
      { start: 180, ms: 100 },
    ];
    assert.strictEqual(busyShare(tasks, 100, 200), 0.7);
    assert.strictEqual(busyShare(tasks, 200, 200), 0);
  });

  it("should pick round axis steps", () => {
    assert.deepStrictEqual([33, 100, 900, 2400].map((max) => tickStep(max, 3)), [20, 50, 500, 1000]);
  });
});
