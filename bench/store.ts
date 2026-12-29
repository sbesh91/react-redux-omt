import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { board, boardSelectors } from "./apps/board.state";
import { chat, chatSelectors } from "./apps/chat.state";
import { form, formSelectors } from "./apps/form.state";
import { grid, gridSelectors } from "./apps/grid.state";
import { load, loadSelectors, loadThunks } from "./apps/load.state";
import { pages, pageSelectors } from "./apps/pages.state";
import { prices, priceSelectors } from "./apps/prices.state";
import { search, searchSelectors } from "./apps/search.state";
import { workspace, workspaceSelectors, workspaceThunks } from "./apps/workspace.state";
import { benchSelectors, reducer as bench } from "./state";

const reducer = combineReducers({
  bench,
  search,
  grid,
  prices,
  chat,
  board,
  pages,
  load,
  form,
  workspace,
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
  ...loadSelectors,
  ...formSelectors,
  ...workspaceSelectors,
} as const;

export const thunks = { ...loadThunks, ...workspaceThunks } as const;

export type RootState = ReturnType<typeof reducer>;
export type Selectors = typeof selectors;
