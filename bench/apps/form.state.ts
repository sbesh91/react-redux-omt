import {
  combineReducers,
  createSelector,
  createSlice,
  PayloadAction,
} from "@reduxjs/toolkit";
import { createWorkerSelector } from "../../src/worker-functions";

type Fields = Record<string, string>;
export const field = (i: number) => `field-${i}`;

const values = createSlice({
  name: "form/values",
  initialState: {} as Fields,
  reducers: {
    seedForm: (_, { payload }: PayloadAction<number>) =>
      Object.fromEntries(
        Array.from({ length: payload }, (_, i) => [field(i), ""])
      ),
    setField: (
      state,
      { payload }: PayloadAction<{ name: string; value: string }>
    ) => {
      state[payload.name] = payload.value;
    },
  },
});

export const { seedForm, setField } = values.actions;

const touched = createSlice({
  name: "form/touched",
  initialState: {} as Record<string, boolean>,
  reducers: {},
  extraReducers: (builder) =>
    builder
      .addCase(seedForm, () => ({}))
      .addCase(setField, (state, { payload }) => {
        state[payload.name] = true;
      }),
});

export const form = combineReducers({
  values: values.reducer,
  touched: touched.reducer,
});

type State = { form: ReturnType<typeof form> };

const errors = createSelector(
  (state: State) => state.form.values,
  (all) => {
    const found: Record<string, string> = {};
    for (const [name, value] of Object.entries(all)) {
      if (!value) found[name] = "Required";
      else if (value.length < 3) found[name] = "Use at least 3 characters";
      else if (!/^[a-z ]+$/i.test(value)) found[name] = "Use letters only";
    }
    return found;
  }
);

const fieldValue = (state: State, name: string) => state.form.values[name]!;
const fieldError = (state: State, name: string) =>
  state.form.touched[name] ? errors(state)[name] ?? "" : "";
const errorCount = createSelector(errors, (all) => Object.keys(all).length);

export const formSelectors = {
  fieldValue: createWorkerSelector("fieldValue", fieldValue),
  fieldError: createWorkerSelector("fieldError", fieldError),
  errorCount: createWorkerSelector("errorCount", errorCount),
} as const;
