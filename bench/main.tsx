import React from "react";
import { Provider, useSelector } from "react-redux";
import { install } from "./harness";
import { BenchState, selectors } from "./state";
import { createStore } from "./store";

const store = createStore();

install({
  dispatch: store.dispatch,
  useValue: (selector, params) => {
    const fn = selectors[selector].fn as (
      state: BenchState,
      ...params: number[]
    ) => unknown;
    return useSelector((state: BenchState) => fn(state, ...params));
  },
  wrap: (children) => <Provider store={store}>{children}</Provider>,
});
