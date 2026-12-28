import {
  combineReducers,
  createEntityAdapter,
  createSelector,
  createSlice,
  PayloadAction,
} from "@reduxjs/toolkit";
import { createWorkerSelector } from "../../src/worker-functions";

export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  rating: number;
  stock: number;
}

const COLORS = ["Black", "White", "Silver", "Blue", "Green", "Red"];
const KINDS = ["Wireless", "Compact", "Portable", "Classic", "Premium"];
const CATEGORIES = [
  "Keyboard",
  "Headphones",
  "Speaker",
  "Monitor",
  "Webcam",
  "Charger",
  "Lamp",
];

const products = createEntityAdapter<Product>();

const catalog = createSlice({
  name: "search/catalog",
  initialState: products.getInitialState(),
  reducers: {
    seedSearch: (_, { payload }: PayloadAction<number>) =>
      products.setAll(
        products.getInitialState(),
        Array.from({ length: payload }, (_, id) => {
          const category = CATEGORIES[id % CATEGORIES.length]!;
          return {
            id,
            name: `${COLORS[id % 6]} ${KINDS[id % 5]} ${category} ${id}`,
            category,
            price: 10 + ((id * 7919) % 990),
            rating: 1 + ((id * 31) % 40) / 10,
            stock: (id * 17) % 30,
          };
        })
      ),
  },
});

const filters = createSlice({
  name: "search/filters",
  initialState: { query: "", inStock: true },
  reducers: {
    setQuery: (state, { payload }: PayloadAction<string>) => {
      state.query = payload;
    },
  },
});

export const { seedSearch } = catalog.actions;
export const { setQuery } = filters.actions;
export const search = combineReducers({
  catalog: catalog.reducer,
  filters: filters.reducer,
});

type State = { search: ReturnType<typeof search> };
const { selectAll } = products.getSelectors<State>((s) => s.search.catalog);

const matches = createSelector(
  selectAll,
  (state: State) => state.search.filters,
  (all, { query, inStock }) => {
    const words = query.toLowerCase().split(" ").filter(Boolean);
    return all
      .filter((product) => {
        const name = product.name.toLowerCase();
        return (
          (!inStock || product.stock > 0) &&
          words.every((word) => name.includes(word))
        );
      })
      .sort((a, b) => b.rating - a.rating || a.price - b.price || a.id - b.id);
  }
);

const searchResults = createSelector(
  matches,
  (state: State) => state.search.filters.query,
  (found, query) => ({
    query,
    count: found.length,
    products: found.slice(0, 40),
  })
);

const searchFacets = createSelector(matches, (found) => {
  const counts: Record<string, number> = {};
  for (const { category } of found) {
    counts[category] = (counts[category] ?? 0) + 1;
  }
  return CATEGORIES.map((name) => ({ name, count: counts[name] ?? 0 }));
});

export const searchSelectors = {
  searchResults: createWorkerSelector("searchResults", searchResults),
  searchFacets: createWorkerSelector("searchFacets", searchFacets),
} as const;
