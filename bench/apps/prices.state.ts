import {
  combineReducers,
  createEntityAdapter,
  createSelector,
  createSlice,
  PayloadAction,
} from "@reduxjs/toolkit";
import { createWorkerSelector } from "../../src/worker-functions";

export interface Quote {
  id: string;
  last: number;
  open: number;
  volume: number;
}

export const symbol = (i: number) => `SYM${i}`;
const quotes = createEntityAdapter<Quote>();

const quoteSlice = createSlice({
  name: "prices/quotes",
  initialState: quotes.getInitialState({ asOf: 0 }),
  reducers: {
    seedPrices: (_, { payload }: PayloadAction<number>) =>
      quotes.setAll(
        quotes.getInitialState({ asOf: 0 }),
        Array.from({ length: payload }, (_, i) => {
          const open = 1_000 + ((i * 7919) % 50_000);
          return { id: symbol(i), last: open, open, volume: 0 };
        })
      ),
    ticksReceived: (
      state,
      { payload }: PayloadAction<{ asOf: number; quotes: Quote[] }>
    ) => {
      state.asOf = payload.asOf;
      quotes.upsertMany(state, payload.quotes);
    },
  },
});

export const { seedPrices, ticksReceived } = quoteSlice.actions;

const positionSlice = createSlice({
  name: "prices/positions",
  initialState: [] as { symbol: string; shares: number; cost: number }[],
  reducers: {},
  extraReducers: (builder) =>
    builder.addCase(seedPrices, (_, { payload }) =>
      Array.from({ length: payload / 2 }, (_, i) => ({
        symbol: symbol(i * 2),
        shares: 1 + ((i * 13) % 90),
        cost: 1_000 + ((i * 7907) % 50_000),
      }))
    ),
});

export const prices = combineReducers({
  quotes: quoteSlice.reducer,
  positions: positionSlice.reducer,
});

type State = { prices: ReturnType<typeof prices> };
const { selectAll, selectEntities } = quotes.getSelectors<State>(
  (s) => s.prices.quotes
);

const quote = (state: State, id: string) => selectEntities(state)[id]!;

const portfolio = createSelector(
  selectEntities,
  (state: State) => state.prices.positions,
  (state: State) => state.prices.quotes.asOf,
  (entities, positions, asOf) => {
    let value = 0;
    let cost = 0;
    for (const position of positions) {
      value += entities[position.symbol]!.last * position.shares;
      cost += position.cost * position.shares;
    }
    return { asOf, value, gain: value - cost };
  }
);

const change = (q: Quote) => (q.last - q.open) / q.open;
const movers = createSelector(selectAll, (all) =>
  [...all]
    .sort((a, b) => Math.abs(change(b)) - Math.abs(change(a)))
    .slice(0, 10)
);

export const priceSelectors = {
  quote: createWorkerSelector("quote", quote),
  portfolio: createWorkerSelector("portfolio", portfolio),
  movers: createWorkerSelector("movers", movers),
} as const;
