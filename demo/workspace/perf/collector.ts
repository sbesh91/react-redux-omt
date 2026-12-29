// Measures the page into module state, so it costs no renders and survives the remount that comes
// with a new store. Components read it when `useTick` wakes them.
import { useEffect, useReducer } from "react";
import { onUpdate, stats } from "../runtime";
import {
  addFrame,
  Bucket,
  busyShare,
  droppedFrames,
  fpsOf,
  Mode,
  percentile,
  refreshRate,
  WINDOW_MS,
} from "./metrics";

const TICK_MS = 250;
const RATE_MS = 5_000;
// shortcut: p95 covers the last 2,000 updates of each mode, keep a histogram if a run needs more.
const MAX_UPDATES = 2_000;

interface Totals {
  ms: number;
  frames: number;
  worst: number;
  blocked: number;
  updates: number[];
  updateCount: number;
}
type PerMode<T> = Record<Mode, T>;
const noTotals = (): Totals => ({
  ms: 0,
  frames: 0,
  worst: 0,
  blocked: 0,
  updates: [],
  updateCount: 0,
});
const perMode = <T>(create: () => T): PerMode<T> => ({ main: create(), worker: create() });

export type Source = "session" | "test";
const totals: Record<Source, PerMode<Totals>> = {
  session: perMode(noTotals),
  test: perMode(noTotals),
};
let loads: Partial<PerMode<number>> = {};
let seenLoad: number | null = null;
/** The longest event of each interaction, by interaction id. */
let interactions = perMode(() => new Map<number, number>());

export const buckets: Bucket[] = [];
export const switches: { at: number; mode: Mode }[] = [];
export let refreshHz: number | null = null;
/** What the page is doing. Not `ready` while a store loads or is replaced. */
export const page = { mode: "worker" as Mode, size: 0, ready: false };

let recentFrames: number[] = [];
let longTasks: { start: number; ms: number }[] = [];
let updates: { at: number; ms: number }[] = [];
let samples: {
  at: number;
  reducerMs: number;
  selectorMs: number;
  slowest: typeof stats.slowest;
}[] = [];

/** Work that started earlier than this belongs to loading, switching, or a hidden tab. */
let countFrom = 0;
let testFrom: number | null = null;

const supported =
  typeof PerformanceObserver === "undefined" ? [] : PerformanceObserver.supportedEntryTypes ?? [];
const hasLongTasks = supported.includes("longtask");
const hasInteractions =
  supported.includes("event") && "interactionId" in PerformanceEventTiming.prototype;

function countInto(start: number): Totals[] {
  if (!page.ready || document.hidden || start < countFrom) return [];
  const session = totals.session[page.mode];
  return testFrom !== null && start >= testFrom ? [session, totals.test[page.mode]] : [session];
}

let lastFrame: number | null = null;
function onFrame(at: number) {
  requestAnimationFrame(onFrame);
  const start = lastFrame;
  lastFrame = document.hidden ? null : at;
  if (start === null || lastFrame === null || at <= start) return;
  const ms = at - start;
  recentFrames.push(ms);
  if (recentFrames.length >= 120 || (refreshHz === null && recentFrames.length >= 30)) {
    refreshHz = refreshRate(recentFrames, refreshHz);
    recentFrames = [];
  }
  addFrame(buckets, at, ms, page.mode, droppedFrames(ms, refreshHz));
  for (const total of countInto(start)) {
    total.ms += ms;
    total.frames++;
    total.worst = Math.max(total.worst, ms);
  }
}

const listeners = new Set<() => void>();
export const notify = () => listeners.forEach((listener) => listener());

/** Renders the component about four times a second. */
export function useTick() {
  const [, tick] = useReducer((n: number) => n + 1, 0);
  useEffect(() => {
    listeners.add(tick);
    return () => void listeners.delete(tick);
  }, []);
}

function onTick() {
  if (document.hidden) return;
  const at = performance.now();
  const { reducerMs, selectorMs, slowest, loadMs } = stats;
  const before = samples[samples.length - 1];
  const worked = before?.reducerMs !== reducerMs || before.selectorMs !== selectorMs;
  samples.push({ at, reducerMs, selectorMs, slowest: worked ? slowest : null });
  samples = samples.filter((sample) => sample.at >= at - RATE_MS);
  updates = updates.filter((update) => update.at >= at - WINDOW_MS);
  longTasks = longTasks.filter((task) => task.start + task.ms >= at - WINDOW_MS);
  while (switches[0] && switches[0].at < at - WINDOW_MS) switches.shift();
  if (page.ready && loadMs !== null && loadMs !== seenLoad) {
    seenLoad = loadMs;
    loads[page.mode] = loadMs;
  }
  notify();
}

let started = false;
export function startCollector() {
  if (started) return;
  started = true;
  requestAnimationFrame(onFrame);
  setInterval(onTick, TICK_MS);
  document.addEventListener("visibilitychange", () => {
    lastFrame = null;
    recentFrames = [];
    countFrom = performance.now();
  });
  onUpdate(({ ms, mode }) => {
    const at = performance.now();
    if (mode !== page.mode || document.hidden) return;
    updates.push({ at, ms });
    for (const total of countInto(at - ms)) {
      total.updates[total.updateCount++ % MAX_UPDATES] = ms;
    }
  });
  if (hasLongTasks) {
    new PerformanceObserver((list) => {
      for (const { startTime, duration } of list.getEntries()) {
        longTasks.push({ start: startTime, ms: duration });
        for (const total of countInto(startTime)) total.blocked += duration - 50;
      }
    }).observe({ type: "longtask" });
  }
  if (hasInteractions) {
    new PerformanceObserver((list) => {
      const times = interactions[page.mode];
      if (!page.ready) return;
      for (const entry of list.getEntries()) {
        const id = (entry as PerformanceEventTiming & { interactionId: number }).interactionId;
        if (id && entry.startTime >= countFrom) times.set(id, Math.max(times.get(id) ?? 0, entry.duration));
      }
    }).observe({ type: "event", durationThreshold: 16 } as PerformanceObserverInit);
  }
}

export function setPage(mode: Mode, size: number, ready: boolean) {
  if (page.size && size !== page.size) reset();
  if (page.size && mode !== page.mode) {
    switches.push({ at: performance.now(), mode });
    // The two stores ran on different threads, so their work must not be mixed.
    samples = [];
    updates = [];
  }
  if (ready && !page.ready) countFrom = performance.now();
  Object.assign(page, { mode, size, ready });
}

export function reset() {
  totals.session = perMode(noTotals);
  totals.test = perMode(noTotals);
  interactions = perMode(() => new Map());
  // The store that is running keeps its load time, unless it is being replaced.
  const current = loads[page.mode];
  loads = page.ready && current !== undefined ? { [page.mode]: current } : {};
  notify();
}

export function beginTest(mode: Mode) {
  totals.test[mode] = noTotals();
  testFrom = performance.now();
}
export const endTest = () => void (testFrom = null);
export const clearTests = () => void (totals.test = perMode(noTotals));
export const testedMs = (mode: Mode) => totals.test[mode].ms;

export const currentFps = () => fpsOf(buckets, 10, performance.now());
export const droppedInWindow = () => buckets.reduce((sum, bucket) => sum + bucket.dropped, 0);

/** Undefined means that the browser cannot measure it, and null that there is nothing yet. */
type Reading = number | null | undefined;

export interface Row {
  fps: Reading;
  worst: Reading;
  blockedPerMinute: Reading;
  updateP95: Reading;
  /** Both modes drop updates when they fall behind, so latency means little without this. */
  updatesPerSecond: Reading;
  loadMs: Reading;
  measuredMs: number;
}
export function compare(source: Source, mode: Mode): Row {
  const { ms, frames, worst, blocked, updates, updateCount } = totals[source][mode];
  return {
    fps: ms ? (frames * 1000) / ms : null,
    worst: ms ? worst : null,
    blockedPerMinute: !hasLongTasks ? undefined : ms ? (blocked * 60_000) / ms : null,
    updateP95: percentile(updates, 0.95),
    updatesPerSecond: ms ? (updateCount * 1000) / ms : null,
    loadMs: loads[mode] ?? null,
    measuredMs: ms,
  };
}

export function readStats() {
  const at = performance.now();
  const first = samples[0];
  const last = samples[samples.length - 1];
  const seconds = first && last ? (last.at - first.at) / 1000 : 0;
  // A new store may start its totals over.
  const perSecond = (key: "reducerMs" | "selectorMs") =>
    seconds ? Math.max(0, last![key] - first![key]) / seconds : null;
  const reducerRate = perSecond("reducerMs");
  const selectorRate = perSecond("selectorMs");
  // Most store runs are too short to be long tasks, but on this thread they keep it busy too.
  const inStore = page.mode === "main" ? ((reducerRate ?? 0) + (selectorRate ?? 0)) / 1000 : 0;
  const slowest = samples.reduce<typeof stats.slowest>(
    (worst, sample) =>
      sample.slowest && sample.slowest.ms > (worst?.ms ?? 0) ? sample.slowest : worst,
    null
  );
  const latencies = updates.map((update) => update.ms);
  const taps = [...interactions[page.mode].values()];
  const memory = (performance as { memory?: { usedJSHeapSize: number } }).memory;
  return {
    busy: hasLongTasks
      ? Math.min(1, Math.max(inStore, busyShare(longTasks, at - RATE_MS, at)))
      : undefined,
    longTasks: hasLongTasks ? longTasks.length : undefined,
    longestTask: hasLongTasks ? Math.max(0, ...longTasks.map((task) => task.ms)) : undefined,
    blocked: hasLongTasks ? longTasks.reduce((sum, task) => sum + task.ms - 50, 0) : undefined,
    interactionP75: hasInteractions ? percentile(taps, 0.75) : undefined,
    interactionWorst: hasInteractions ? percentile(taps, 1) : undefined,
    updateP50: percentile(latencies, 0.5),
    updateP95: percentile(latencies, 0.95),
    reducerRate,
    selectorRate,
    slowest,
    pending: stats.pending,
    skipped: stats.skippedSyncs,
    heap: memory?.usedJSHeapSize,
    nodes: document.getElementsByTagName("*").length,
    loadMs: stats.loadMs,
  };
}
