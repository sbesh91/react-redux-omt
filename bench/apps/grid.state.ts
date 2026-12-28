import {
  combineReducers,
  createEntityAdapter,
  createSelector,
  createSlice,
  PayloadAction,
} from "@reduxjs/toolkit";
import { createCachedSelector } from "re-reselect";
import { createWorkerSelector } from "../../src/worker-functions";

interface Customer {
  id: number;
  name: string;
}
interface Order {
  id: number;
  customerId: number;
  status: string;
  total: number;
}

const CUSTOMERS = 1_000;
const STATUSES = ["Paid", "Pending", "Shipped", "Refunded"];
const customers = createEntityAdapter<Customer>();
const orders = createEntityAdapter<Order>();

const orderSlice = createSlice({
  name: "grid/orders",
  initialState: orders.getInitialState(),
  reducers: {
    seedGrid: (_, { payload }: PayloadAction<number>) =>
      orders.setAll(
        orders.getInitialState(),
        Array.from({ length: payload }, (_, id) => ({
          id,
          customerId: (id * 7) % CUSTOMERS,
          status: STATUSES[id % 4]!,
          total: (id * 7919) % 5000,
        }))
      ),
  },
});

export const { seedGrid } = orderSlice.actions;

const customerSlice = createSlice({
  name: "grid/customers",
  initialState: customers.getInitialState(),
  reducers: {},
  extraReducers: (builder) =>
    builder.addCase(seedGrid, () =>
      customers.setAll(
        customers.getInitialState(),
        Array.from({ length: CUSTOMERS }, (_, id) => ({
          id,
          name: `Customer ${id}`,
        }))
      )
    ),
});

export const grid = combineReducers({
  orders: orderSlice.reducer,
  customers: customerSlice.reducer,
});

type State = { grid: ReturnType<typeof grid> };

const gridSummary = createSelector(
  orders.getSelectors<State>((s) => s.grid.orders).selectAll,
  (all) => ({
    count: all.length,
    total: all.reduce((sum, order) => sum + order.total, 0),
  })
);

// Joins an order to its customer, memoized per row.
const orderAt = (state: State, index: number) =>
  state.grid.orders.entities[state.grid.orders.ids[index]!]!;
const gridRow = createCachedSelector(
  orderAt,
  (state: State, index: number) =>
    state.grid.customers.entities[orderAt(state, index).customerId]!,
  (order, customer) => ({ ...order, customer: customer.name })
)((_, index) => index);

export const gridSelectors = {
  gridSummary: createWorkerSelector("gridSummary", gridSummary),
  gridRow: createWorkerSelector(
    "gridRow",
    // A plain function, so its parameters can be inferred.
    (state: State, index: number) => gridRow(state, index)
  ),
} as const;
