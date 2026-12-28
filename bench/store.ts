import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { board, boardSelectors } from "./apps/board.state";
import { chat, chatSelectors } from "./apps/chat.state";
import { form, formSelectors } from "./apps/form.state";
import { grid, gridSelectors } from "./apps/grid.state";
import { pages, pageSelectors } from "./apps/pages.state";
import { prices, priceSelectors } from "./apps/prices.state";
import { search, searchSelectors } from "./apps/search.state";
import { benchSelectors, reducer as bench } from "./state";

const reducer = combineReducers({
  bench,
  search,
  grid,
  prices,
  chat,
  board,
  pages,
  form,
});

export const createStore = () => configureStore({ reducer });

export const selectors = {
  ...benchSelectors,
  ...searchSelectors,
  ...gridSelectors,
  ...priceSelectors,
  ...chatSelectors,
  ...boardSelectors,
  ...pageSelectors,
  ...formSelectors,
} as const;

export type RootState = ReturnType<typeof reducer>;
export type Selectors = typeof selectors;
