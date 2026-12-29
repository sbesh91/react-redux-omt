import * as assert from "assert";
import "mocha";
import { createSimulator } from "../demo/workspace/runtime/simulator";

describe("workspace simulator", () => {
  const original = { setTimeout, clearTimeout, now: performance.now };
  let time: number;
  let timer: { at: number; run: () => void } | null;
  let pending: number;
  let skipped: number;
  let sent: { at: number; due: number }[];
  let simulate: ReturnType<typeof createSimulator>;

  beforeEach(() => {
    time = pending = skipped = 0;
    timer = null;
    sent = [];
    performance.now = () => time;
    globalThis.setTimeout = ((run: () => void, ms: number) => {
      timer = { at: time + ms, run };
    }) as any;
    globalThis.clearTimeout = (() => (timer = null)) as any;
    simulate = createSimulator({
      send: (_, due) => sent.push({ at: time, due }),
      pending: () => pending,
      skipped: (count) => (skipped += count),
      newId: () => 0,
    });
  });

  afterEach(() => {
    Object.assign(globalThis, {
      setTimeout: original.setTimeout,
      clearTimeout: original.clearTimeout,
    });
    performance.now = original.now;
  });

  /** Runs the next timer, `late` ms after it was due. */
  const tick = (late = 0) => {
    const { at, run } = timer!;
    time = at + late;
    run();
  };

  it("should send an update when it is due", () => {
    simulate(10, 100);
    tick();
    tick(5);
    assert.deepStrictEqual(sent, [
      { at: 100, due: 100 },
      { at: 205, due: 200 },
    ]);
  });

  it("should count from the first update that a blocked page missed", () => {
    simulate(10, 100);
    tick(250);
    assert.deepStrictEqual(sent, [{ at: 350, due: 100 }]);
    assert.strictEqual(skipped, 2);
  });

  it("should count from the first update skipped while one was waiting", () => {
    simulate(10, 100);
    pending = 1;
    tick();
    tick();
    pending = 0;
    tick();
    tick();
    assert.deepStrictEqual(sent, [
      { at: 300, due: 100 },
      { at: 400, due: 400 },
    ]);
    assert.strictEqual(skipped, 2);
  });
});
