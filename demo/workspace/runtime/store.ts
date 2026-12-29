// The store, selectors, and thunks, set up the same way on either thread.
import { AnyAction, autoBatchEnhancer, configureStore, SHOULD_AUTOBATCH } from "@reduxjs/toolkit";
import { createWorkerThunk } from "../../../src";
import { loaded, loading, replayed, RootState, viewOf, WorkspaceState } from "../contract";
import { workspace } from "../state/reducer";
import { createSeed } from "../state/seed";
import { selectors } from "../state/selectors";

export type Report = (kind: "reducer" | "selector", name: string, ms: number) => void;
export interface Timings {
  reducerMs: number;
  selectorMs: number;
  selectorRuns: number;
  slowest: { name: string; ms: number };
}
type Selectors = Record<string, { name: string; fn: (state: any, ...params: any[]) => unknown }>;

const REPORT_MS = 250;
const LOADING_VISIBLE_MS = 50;

/** Adds up every run, and passes the totals on a few times a second. */
export function createReport(send: (timings: Timings) => void): Report {
  let timings: Timings | null = null;
  return (kind, name, ms) => {
    if (!timings) {
      timings = { reducerMs: 0, selectorMs: 0, selectorRuns: 0, slowest: { name, ms } };
      setTimeout(() => {
        send(timings!);
        timings = null;
      }, REPORT_MS);
    }
    if (kind === "reducer") {
      timings.reducerMs += ms;
    } else {
      timings.selectorMs += ms;
      timings.selectorRuns++;
    }
    if (ms > timings.slowest.ms) timings.slowest = { name, ms };
  };
}

export function createStore(report: Report) {
  return configureStore({
    reducer: {
      workspace(state: WorkspaceState | undefined, action: AnyAction) {
        const start = performance.now();
        const next = workspace(state, action);
        report("reducer", action.type, performance.now() - start);
        return next;
      },
    },
    // The checks walk the whole state after every action, and the devtools keep old states.
    middleware: (defaults) => defaults({ immutableCheck: false, serializableCheck: false }),
    devTools: false,
    enhancers: [autoBatchEnhancer({ type: "tick" })],
  });
}

export function instrumentedSelectors(report: Report): Selectors {
  return Object.fromEntries(
    Object.entries(selectors as Selectors).map(([name, { fn }]) => [
      name,
      {
        name,
        fn(state: RootState, ...params: unknown[]) {
          const start = performance.now();
          const value = fn(state, ...params);
          report("selector", name, performance.now() - start);
          return value;
        },
      },
    ])
  );
}

/** The most results any selector caches. */
const CACHE_SIZE = 50;

/**
 * The selectors are created once and memoize the states they saw. Filling their caches
 * with results from an empty state lets go of every issue of a replaced store.
 */
export function releaseSelectors(empty: RootState) {
  const { issueList, issueIds, board, search, ...byId } = selectors;
  for (let id = -1; id >= -CACHE_SIZE; id--) {
    const view = viewOf({ type: "team", id });
    issueList.fn(empty, view, 0, 1);
    issueIds.fn(empty, view);
    board.fn(empty, view, 1);
    search.fn(empty, String(id), 1);
    // The rest take an id or nothing.
    Object.values(byId as Selectors).forEach(({ fn }) => fn(empty, id));
  }
}

/** What a selector is called in one worker, so no value from an earlier store is ever reused. */
export const nameIn = (store: number, name: string) => `${name}@${store}`;

/** Actions and revision are what the previous store had seen. */
const loadWorkspace =
  (size: number, actions: AnyAction[] = [], revision = 0) =>
  async (dispatch: (action: AnyAction) => unknown, getState: () => RootState) => {
    dispatch(loading({ size }));
    // Creating the seed blocks this thread, so the loading state has to paint first.
    await new Promise((resolve) => setTimeout(resolve, LOADING_VISIBLE_MS));
    // The page has already moved on to another store, and emptied this one.
    if (getState().workspace.size !== size) return;
    // Batched, so nothing ever shows the workspace without the replayed changes.
    dispatch({ ...loaded(createSeed(size)), meta: { [SHOULD_AUTOBATCH]: true } });
    dispatch(replayed({ actions, revision }));
  };

export const thunks = {
  loadWorkspace: createWorkerThunk("loadWorkspace", loadWorkspace),
} as const;
