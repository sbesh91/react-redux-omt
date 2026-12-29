import React, { useEffect, useState } from "react";
import { setMode, setSyncRate, useSelect } from "../runtime";
import { ME, viewOf } from "../contract";
import {
  beginTest,
  clearTests,
  endTest,
  notify,
  page,
  testedMs,
} from "./collector";
import type { Mode } from "./metrics";

const TEST_MS = 10_000;
const TEST_RATE = 60;
const STEP_MS = 250;

// Different searches, groups, and orders, so that no cached result can answer them.
const VIEWS = [
  viewOf({ type: "all" }, { query: "checkout" }),
  viewOf({ type: "all" }, { groupBy: "assignee", orderBy: "updated" }),
  viewOf({ type: "all" }, { query: "fix login", groupBy: "project" }),
  viewOf({ type: "assigned", id: ME }, { groupBy: "priority", orderBy: "created" }),
  viewOf({ type: "all" }, { filters: { priority: [1, 2] }, groupBy: "label", orderBy: "title" }),
  viewOf({ type: "all" }, { query: "android", groupBy: "none", orderBy: "points" }),
];

interface Run {
  modes: Mode[];
  mode: Mode;
  phase: "loading" | "running";
  cancelled: boolean;
}
export let run: Run | null = null;

class Cancelled extends Error {}

async function until(ok: () => boolean) {
  while (!ok()) {
    if (run!.cancelled) throw new Cancelled();
    await new Promise((resolve) => setTimeout(resolve, 50));
  }
}

/** Runs the same load in each mode, then puts back the mode and the live update rate. */
export async function startTest(modes: Mode[], syncRate: number) {
  if (run) return;
  const current: Run = (run = { modes, mode: modes[0]!, phase: "loading", cancelled: false });
  let restore = page.mode;
  if (modes.length > 1) clearTests();
  notify();
  try {
    for (const mode of modes) {
      Object.assign(current, { mode, phase: "loading" });
      notify();
      await until(() => page.ready);
      if (page.mode !== mode) setMode(mode);
      await until(() => page.ready && page.mode === mode);
      // Leave the first render of the new store out of the test.
      const from = performance.now() + 500;
      await until(() => performance.now() >= from);
      setSyncRate(TEST_RATE);
      current.phase = "running";
      beginTest(mode);
      notify();
      await until(() => testedMs(mode) >= TEST_MS || page.mode !== mode);
      endTest();
      setSyncRate(syncRate);
      if (page.mode !== mode) {
        // Someone switched the store elsewhere in the app. That choice wins.
        restore = page.mode;
        break;
      }
    }
  } catch (error) {
    if (!(error instanceof Cancelled)) throw error;
  } finally {
    endTest();
    setSyncRate(syncRate);
    run = null;
    setMode(restore);
    notify();
  }
}

export function cancelTest() {
  if (run) run.cancelled = true;
  notify();
}

export const testProgress = () =>
  run?.phase === "running" ? Math.min(1, testedMs(run.mode) / TEST_MS) : 0;

/** Reads the store the way a busy screen does, but shows nothing. */
export function StressReader() {
  const [step, setStep] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => setStep((n) => n + 1), STEP_MS);
    return () => clearInterval(timer);
  }, []);
  const view = VIEWS[step % VIEWS.length]!;
  useSelect("issueList", view, 0, 50);
  useSelect("search", view.query || "search", 20);
  return <></>;
}
