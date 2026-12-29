import React, {
  createContext,
  Fragment,
  ReactNode,
  useCallback,
  useContext,
  useLayoutEffect,
  useRef,
  useSyncExternalStore,
} from "react";
import { AnyAction } from "@reduxjs/toolkit";
import { dequal } from "dequal";
import { Provider, useSelector } from "react-redux";
import * as omt from "../../../src";
import { loading, RootState, SelectorMap } from "../contract";
import { record } from "./journal";
import { createSimulator } from "./simulator";
import {
  createReport,
  createStore,
  instrumentedSelectors,
  nameIn,
  releaseSelectors,
  thunks,
  Timings,
} from "./store";

export type Mode = "main" | "worker";
export interface Runtime {
  mode: Mode;
  size: number;
  switching: boolean;
  syncRate: number;
}
export interface StoreStats {
  reducerMs: number;
  selectorMs: number;
  selectorRuns: number;
  dispatches: number;
  pending: number;
  skippedSyncs: number;
  slowest: { name: string; ms: number } | null;
  loadMs: number | null;
}
export interface Update {
  ms: number;
  mode: Mode;
  type: string;
}
type Params<K extends keyof SelectorMap> = SelectorMap[K] extends (
  state: RootState,
  ...params: infer P
) => unknown
  ? P
  : never;

/** One store, on either thread. Replaced as a whole by a new mode or size. */
interface Connection {
  id: number;
  mode: Mode;
  /** Only on this thread. */
  local: {
    store: ReturnType<typeof createStore>;
    selectors: ReturnType<typeof instrumentedSelectors>;
  } | null;
  send(action: AnyAction): void;
  load(size: number, actions: AnyAction[], revision: number): void;
  release(): void;
}

let runtime: Runtime = { mode: "worker", size: 300_000, switching: true, syncRate: 2 };
let connection: Connection;
let lastConnection = 0;
let lastId: number;
let requestedAt = 0;
/** Whether the current store has loaded. Until then it would lose any action it got. */
let ready = false;

/** Every page action the store has been sent, for the next store to replay. */
let journal: AnyAction[] = [];
/** The revision of a store that has seen them all. */
let sent = 0;
/** Page actions from while the store was loading. */
let held: AnyAction[] = [];
/** Sent, but not yet on screen. */
const waiting = new Set<{ revision: number; at: number; type: string }>();

const runtimeListeners = new Set<() => void>();
const updateListeners = new Set<(update: Update) => void>();

export const stats: StoreStats = {
  reducerMs: 0,
  selectorMs: 0,
  selectorRuns: 0,
  dispatches: 0,
  get pending() {
    return waiting.size;
  },
  skippedSyncs: 0,
  slowest: null,
  loadMs: null,
};

function addTimings({ reducerMs, selectorMs, selectorRuns, slowest }: Timings) {
  stats.reducerMs += reducerMs;
  stats.selectorMs += selectorMs;
  stats.selectorRuns += selectorRuns;
  stats.slowest = slowest;
}

function update(changes: Partial<Runtime>) {
  runtime = { ...runtime, ...changes };
  runSimulator();
  runtimeListeners.forEach((changed) => changed());
}

/** Ends the wait for a store that will never load, so the other one can be chosen. */
function fail(id: number, error: unknown) {
  console.error(`The ${runtime.mode} store failed`, error);
  if (id === connection.id && !ready) update({ switching: false });
}

function connectWorker(id: number): Connection {
  const worker = new Worker(new URL("worker.ts", import.meta.url), { type: "module" });
  worker.addEventListener("error", (event) => fail(id, event.message || event));
  worker.addEventListener("messageerror", (event) => fail(id, event));

  const { port1, port2 } = new MessageChannel();
  port1.onmessage = ({ data }: MessageEvent<Timings>) => addTimings(data);
  worker.postMessage({ type: "connect", store: id, port: port2 }, [port2]);
  omt.initializeWorkerStoreListener(worker);

  return {
    id,
    mode: "worker",
    local: null,
    send: omt.dispatch,
    load: (...args) => omt.dispatch(thunks.loadWorkspace(...args)),
    release() {
      port1.close();
      worker.terminate();
    },
  };
}

function connectMain(id: number): Connection {
  // The last report of a replaced store would count as work of the new one.
  const report = createReport((timings) => {
    if (id === connection.id) addTimings(timings);
  });
  const store = createStore(report);
  return {
    id,
    mode: "main",
    local: { store, selectors: instrumentedSelectors(report) },
    send: store.dispatch,
    load: (...args) =>
      void store
        .dispatch(thunks.loadWorkspace.fn(...args) as (dispatch: any, getState: any) => Promise<void>)
        .catch((error) => fail(id, error)),
    release() {
      // React may keep the last tree, and with it this store, for a while. Emptying the
      // store frees the issues now, once the components that read it are gone.
      setTimeout(() => {
        store.dispatch(loading({ size: 0 }));
        releaseSelectors(store.getState());
      });
    },
  };
}

function connect(mode: Mode, size: number) {
  connection?.release();
  requestedAt = performance.now();
  ready = false;
  waiting.clear();
  stats.loadMs = null;

  const id = ++lastConnection;
  connection = mode === "worker" ? connectWorker(id) : connectMain(id);
  connection.load(size, journal, sent);
  update({ mode, size, switching: true });
}

function loadedInto(from: Connection) {
  if (from !== connection || ready) return;
  ready = true;
  stats.loadMs = performance.now() - requestedAt;
  held.splice(0).forEach((action) => send(action));
  update({ switching: false });
}

function send(action: AnyAction, due = performance.now()) {
  record(journal, action);
  sent++;
  stats.dispatches++;
  // A hidden page never paints.
  if (!document.hidden) {
    waiting.add({ revision: sent, at: due, type: action.type });
  }
  connection.send(action);
}

/** Reports the updates a render has just shown, once the browser has painted it. */
function painted(revision: number) {
  const shown = [...waiting].filter((update) => update.revision <= revision);
  if (!shown.length) return;
  const { mode } = connection;
  requestAnimationFrame(() => {
    // Animation frames run before the paint, and the next task runs after it.
    const { port1, port2 } = new MessageChannel();
    port1.onmessage = () => {
      port1.close();
      const now = performance.now();
      for (const update of shown) {
        if (!waiting.delete(update)) continue;
        const { at, type } = update;
        updateListeners.forEach((listener) => listener({ ms: now - at, mode, type }));
      }
    };
    port2.postMessage(null);
  });
}

export function dispatch(action: AnyAction, due?: number) {
  if (ready) send(action, due);
  else held.push(action);
}

export const newId = () => ++lastId;

const SEEDED_PROJECTS = 1_200;
/**
 * New ids directly follow the seeded ones. A gap turns the issues table into a hash table,
 * which is over a hundred times slower to copy. Projects share these ids.
 */
const lastSeeded = (size: number) => Math.max(size, SEEDED_PROJECTS) - 1;

const simulate = createSimulator({
  send: dispatch,
  pending: () => stats.pending,
  skipped: (count) => (stats.skippedSyncs += count),
  newId,
});

function runSimulator() {
  simulate(ready && !document.hidden ? runtime.syncRate : 0, runtime.size);
}

export function start() {
  const params = new URLSearchParams(location.search);
  const mode = params.get("store") === "main" ? "main" : "worker";
  const requested = Math.floor(Number(params.get("size")));
  const size = requested > 0 ? requested : runtime.size;

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) waiting.clear();
    runSimulator();
  });
  window.workspaceDemo = { setMode, setSize, setSyncRate, stats };
  lastId = lastSeeded(size);
  connect(mode, size);
}

export function setMode(mode: Mode) {
  if (mode !== runtime.mode) connect(mode, runtime.size);
}

export function setSize(size: number) {
  journal = [];
  held = [];
  sent = 0;
  lastId = lastSeeded(size);
  connect(runtime.mode, size);
}

export function setSyncRate(perSecond: number) {
  update({ syncRate: Math.min(60, Math.max(0, perSecond)) });
}

export function onUpdate(listener: (update: Update) => void) {
  updateListeners.add(listener);
  return () => void updateListeners.delete(listener);
}

function subscribe(changed: () => void) {
  runtimeListeners.add(changed);
  return () => void runtimeListeners.delete(changed);
}

export const useRuntime = () => useSyncExternalStore(subscribe, () => runtime);

const ConnectionContext = createContext<Connection | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const current = useSyncExternalStore(subscribe, () => connection);
  const content = (
    <>
      <Watcher />
      {children}
    </>
  );
  return (
    <ConnectionContext.Provider value={current}>
      <Fragment key={current.id}>
        {current.local ? <Provider store={current.local.store}>{content}</Provider> : content}
      </Fragment>
    </ConnectionContext.Provider>
  );
}

/** Reads the store like any component does, so both modes are measured the same way. */
function Watcher() {
  const current = useContext(ConnectionContext)!;
  const phase = useSelect("status")?.phase;
  const revision = useSelect("revision");
  useLayoutEffect(() => {
    if (phase === "ready") loadedInto(current);
  }, [current, phase]);
  useLayoutEffect(() => {
    if (revision !== undefined) painted(revision);
  }, [revision]);
  return null;
}

export function useSelect<K extends keyof SelectorMap>(
  name: K,
  ...params: Params<K>
): ReturnType<SelectorMap[K]> | undefined {
  const current = useContext(ConnectionContext);
  if (!current) throw new Error("useSelect needs a StoreProvider");

  const stable = useRef(params);
  if (!dequal(stable.current, params)) stable.current = params;

  // Which hook runs never changes for a component, since a new store remounts them all.
  return (current.local ? useMainSelect : useWorkerSelect)(current, name, stable.current) as
    | ReturnType<SelectorMap[K]>
    | undefined;
}

function useMainSelect({ local }: Connection, name: string, params: unknown[]) {
  const { fn } = local!.selectors[name]!;
  return useSelector(useCallback((state: RootState) => fn(state, ...params), [fn, params]));
}

function useWorkerSelect({ id }: Connection, name: string, params: unknown[]) {
  const selector = { name: nameIn(id, name), fn: () => undefined };
  return omt.useWorkerSelector(selector as any, { params } as any).value;
}

declare global {
  interface Window {
    workspaceDemo: {
      setMode: typeof setMode;
      setSize: typeof setSize;
      setSyncRate: typeof setSyncRate;
      stats: StoreStats;
    };
  }
}
