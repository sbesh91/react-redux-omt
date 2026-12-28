import {
  combineReducers,
  createEntityAdapter,
  createSelector,
  createSlice,
  PayloadAction,
} from "@reduxjs/toolkit";
import { createWorkerSelector } from "../../src/worker-functions";

interface Contact {
  id: number;
  name: string;
  email: string;
  city: string;
}
interface Invoice {
  id: number;
  contactId: number;
  amount: number;
  paid: boolean;
}

const contacts = createEntityAdapter<Contact>();
const invoices = createEntityAdapter<Invoice>();

const contactSlice = createSlice({
  name: "pages/contacts",
  initialState: contacts.getInitialState(),
  reducers: {
    seedPages: (_, { payload }: PayloadAction<number>) =>
      contacts.setAll(
        contacts.getInitialState(),
        Array.from({ length: payload }, (_, id) => ({
          id,
          name: `Contact ${id}`,
          email: `contact${id}@example.com`,
          city: `City ${id % 60}`,
        }))
      ),
  },
});

export const { seedPages } = contactSlice.actions;

const invoiceSlice = createSlice({
  name: "pages/invoices",
  initialState: invoices.getInitialState(),
  reducers: {},
  extraReducers: (builder) =>
    builder.addCase(seedPages, (_, { payload }) =>
      invoices.setAll(
        invoices.getInitialState(),
        Array.from({ length: payload }, (_, id) => ({
          id,
          contactId: (id * 7) % payload,
          amount: (id * 7919) % 9000,
          paid: id % 3 > 0,
        }))
      )
    ),
});

export const pages = combineReducers({
  contacts: contactSlice.reducer,
  invoices: invoiceSlice.reducer,
});

type State = { pages: ReturnType<typeof pages> };

const contact = (state: State, id: number) =>
  state.pages.contacts.entities[id]!;
const invoice = (state: State, id: number) =>
  state.pages.invoices.entities[id]!;

const outstanding = createSelector(
  invoices.getSelectors<State>((s) => s.pages.invoices).selectAll,
  (all) => all.reduce((sum, i) => sum + (i.paid ? 0 : i.amount), 0)
);

export const pageSelectors = {
  contact: createWorkerSelector("contact", contact),
  invoice: createWorkerSelector("invoice", invoice),
  outstanding: createWorkerSelector("outstanding", outstanding),
} as const;
