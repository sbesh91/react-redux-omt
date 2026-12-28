import { createSelector, createSlice, PayloadAction } from "@reduxjs/toolkit";
// Not from "../src": that also loads signals, which patches React on the main thread page.
import { createWorkerSelector } from "../src/worker-functions";

// `v` is the tick that last wrote the record. Components report it on commit,
// which is how the harness knows when an update has reached the screen.
export interface Item {
  id: number;
  v: number;
  group: number;
  price: number;
  qty: number;
  name: string;
}

export interface BenchState {
  tick: number;
  ids: number[];
  items: Record<number, Item>;
}

export function makeItems(n: number, v: number): Item[] {
  return Array.from({ length: n }, (_, id) => ({
    id,
    v,
    group: id % 12,
    price: (id * 7919) % 1000,
    qty: (id * 31) % 50,
    name: `Item number ${id}`,
  }));
}

function load(items: Item[], tick: number): BenchState {
  return {
    tick,
    ids: items.map((item) => item.id),
    items: Object.fromEntries(items.map((item) => [item.id, item])),
  };
}

const initialState: BenchState = { tick: 0, ids: [], items: {} };

const slice = createSlice({
  name: "bench",
  initialState,
  reducers: {
    // Generates the data where the store lives, so worker mode never holds it on the main thread.
    seed: (_, { payload }: PayloadAction<number>) =>
      load(makeItems(payload, 0), 0),
    touchOne: (
      state,
      { payload }: PayloadAction<{ tick: number; id: number }>
    ) => {
      const item = state.items[payload.id]!;
      state.tick = item.v = payload.tick;
      item.price = (item.price + 137) % 1000;
    },
    updateAll: (state, { payload }: PayloadAction<{ tick: number }>) => {
      state.tick = payload.tick;
      for (const id of state.ids) {
        const item = state.items[id]!;
        item.v = payload.tick;
        item.price = (item.price + 137) % 1000;
      }
    },
    ingest: (
      _,
      { payload }: PayloadAction<{ tick: number; items: Item[] }>
    ) => load(payload.items, payload.tick),
  },
});

export const { seed, touchOne, updateAll, ingest } = slice.actions;
export const reducer = slice.reducer;

type State = { bench: BenchState };

const allItems = (state: State) => state.bench.items;
const allIds = (state: State) => state.bench.ids;
const version = (state: State) => state.bench.tick;

// A dashboard style selector: filter, group, and sort everything, return a little.
const report = createSelector(allItems, allIds, version, (items, ids, v) => {
  const totals: Record<number, number> = {};
  const matches: Item[] = [];
  for (const id of ids) {
    const item = items[id]!;
    totals[item.group] = (totals[item.group] ?? 0) + item.price * item.qty;
    if (item.qty > 10) matches.push(item);
  }
  matches.sort((a, b) => b.price * b.qty - a.price * a.qty || a.id - b.id);
  return { v, totals, top: matches.slice(0, 20) };
});

const summary = createSelector(allItems, allIds, version, (items, ids, v) => ({
  v,
  count: ids.length,
  last: items[ids.length - 1]!.price,
}));

const row = (state: State, id: number) => state.bench.items[id]!;

const page = createSelector(
  allItems,
  allIds,
  version,
  (_: State, count: number) => count,
  (items, ids, v, count) => ({
    v,
    rows: ids.slice(0, count).map((id) => items[id]!),
  })
);

export const benchSelectors = {
  version: createWorkerSelector("version", version),
  report: createWorkerSelector("report", report),
  summary: createWorkerSelector("summary", summary),
  row: createWorkerSelector("row", row),
  page: createWorkerSelector("page", page),
} as const;
