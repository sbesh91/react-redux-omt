import React from "react";
import { Provider, useSelector } from "react-redux";
import { install } from "./harness";
import { WORKER_THUNK, WorkerThunk, WorkerThunkAction } from "../src/types";
import { createStore, RootState, selectors, thunks } from "./store";

const store = createStore();

install({
  // The same thunk, run by Redux Toolkit's middleware on this thread.
  dispatch: (action) => {
    if (action.type !== WORKER_THUNK) return store.dispatch(action);
    const { name, args } = action as WorkerThunkAction;
    return store.dispatch(
      (thunks as Record<string, WorkerThunk>)[name]!.fn(...args) as any
    );
  },
  useValue: (selector, params) => {
    const fn = selectors[selector].fn as (
      state: RootState,
      ...params: unknown[]
    ) => unknown;
    return useSelector((state: RootState) => fn(state, ...params));
  },
  wrap: (children) => <Provider store={store}>{children}</Provider>,
});
