import React, { useLayoutEffect } from "react";
import { createRoot } from "react-dom/client";
import { Action } from "redux";
import { connect } from "./apps/connect";
import { Cell, cells, Probe } from "./scenarios";
import type { Selectors } from "./store";

export interface Mode {
  dispatch: (action: Action) => unknown;
  useValue: (selector: keyof Selectors, params: unknown[]) => unknown;
  wrap: (children: React.ReactElement) => React.ReactElement;
}

const WARMUP = 5;
const nextFrame = () => new Promise<number>(requestAnimationFrame);
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

const idle = () => new Promise((r) => requestIdleCallback(r));

/** Resolves once the main thread runs dry twice, so worker messages still in flight are counted. */
async function quiet() {
  await idle();
  await sleep(10);
  await idle();
}

export function install(mode: Mode) {
  connect(mode);
  const { dispatch, useValue, wrap } = mode;
  const root = document.getElementById("root")!;
  let cell: Cell;
  let tick = 0;
  let renders = 0;
  const latest: unknown[] = [];
  let pending: { tick: number; left: number; done: () => void }[] = [];

  function committed(v: number) {
    for (const p of pending) if (v >= p.tick && --p.left === 0) p.done();
    pending = pending.filter((p) => p.left > 0);
  }

  const settled = (t: number, left: number) =>
    new Promise<void>((done) => pending.push({ tick: t, left, done }));

  /** Resolves on the DOM change that makes the screen show this tick. */
  const shown = (done: (tick: number) => boolean, t: number) =>
    new Promise<void>((resolve) => {
      const observer = new MutationObserver(() => {
        if (!done(t)) return;
        observer.disconnect();
        resolve();
      });
      observer.observe(root, {
        childList: true,
        characterData: true,
        subtree: true,
      });
    });

  function Subscriber({ slot }: { slot: number }) {
    const { selector, params } = cell as Cell & Probe;
    const value = useValue(selector, params(slot));
    renders++;
    useLayoutEffect(() => {
      if (value === undefined) return;
      latest[slot] = value;
      committed(typeof value === "number" ? value : (value as { v: number }).v);
    }, [value]);
    return <i>{typeof value === "object" ? "row" : String(value)}</i>;
  }

  // `start` is when the update was due, so a blocked main thread cannot hide late dispatches.
  async function update(start = performance.now()) {
    const t = ++tick;
    if ("App" in cell) {
      const done = shown(cell.done, t);
      cell.step(t);
      await done;
    } else {
      const action = cell.action(t);
      const done = settled(t, cell.expected);
      dispatch(action);
      await done;
    }
    return performance.now() - start;
  }

  async function setup(index: number) {
    cell = cells[index]!;
    dispatch(cell.seed);
    if ("App" in cell) {
      const ready = shown(cell.done, 0);
      createRoot(root).render(wrap(<cell.App />));
      await ready;
    } else {
      const ready = settled(0, cell.subscribers);
      const slots = Array.from({ length: cell.subscribers }, (_, i) => i);
      createRoot(root).render(
        wrap(<>{slots.map((slot) => <Subscriber key={slot} slot={slot} />)}</>)
      );
      await ready;
    }
    await quiet();
    for (let i = 0; i < WARMUP; i++) {
      await update();
      await quiet();
    }
  }

  async function run(dispatches: number) {
    let blocked = 0;
    const count = (list: PerformanceEntry[]) =>
      list.forEach((entry) => (blocked += entry.duration - 50));
    const observer = new PerformanceObserver((l) => count(l.getEntries()));
    observer.observe({ type: "longtask" });

    let worstFrame = 0;
    let watching = true;
    let last = await nextFrame();
    const watch = (now: number) => {
      worstFrame = Math.max(worstFrame, now - last);
      last = now;
      if (watching) requestAnimationFrame(watch);
    };
    requestAnimationFrame(watch);

    renders = 0;
    const latencies: number[] = [];
    if (cell.everyMs) {
      const updates: Promise<number>[] = [];
      const start = performance.now();
      for (let i = 0; i < dispatches; i++) {
        const due = start + i * cell.everyMs;
        await sleep(Math.max(0, due - performance.now()));
        updates.push(update(due));
      }
      latencies.push(...(await Promise.all(updates)));
      await quiet();
    } else {
      for (let i = 0; i < dispatches; i++) {
        latencies.push(await update());
        await quiet();
      }
    }

    watching = false;
    await sleep(100); // long task entries are delivered asynchronously
    count(observer.takeRecords());
    observer.disconnect();
    return {
      latencies,
      blocked,
      worstFrame,
      // Screens mix many components, so a single render count would mean little.
      renders: "App" in cell ? null : renders / dispatches,
      final: "App" in cell ? root.innerHTML : JSON.stringify(latest),
    };
  }

  Object.assign(globalThis, {
    bench: {
      cells: cells.map((c) => ({
        scenario: c.scenario,
        title: c.title,
        question: c.question,
        unit: c.unit,
        size: c.size,
        screen: "App" in c,
      })),
      setup,
      run,
      where: () =>
        `at update ${tick}, page ${document.visibilityState}, showing: ${root.innerText.slice(0, 200)}`,
    },
  });
}
