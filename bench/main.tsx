import React from "react";
import { Provider, useSelector } from "react-redux";
import { install } from "./harness";
import { createStore, RootState, selectors } from "./store";

const store = createStore();

install({
  dispatch: store.dispatch,
  useValue: (selector, params) => {
    const fn = selectors[selector].fn as (
      state: RootState,
      ...params: unknown[]
    ) => unknown;
    return useSelector((state: RootState) => fn(state, ...params));
  },
  wrap: (children) => <Provider store={store}>{children}</Provider>,
});
