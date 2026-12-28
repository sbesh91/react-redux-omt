import {
  createEntityAdapter,
  createSelector,
  createSlice,
  PayloadAction,
} from "@reduxjs/toolkit";
import { createWorkerSelector, createWorkerThunk } from "../../src";

interface Post {
  id: number;
  author: string;
  title: string;
  likes: number;
}

const posts = createEntityAdapter<Post>();

const slice = createSlice({
  name: "load",
  initialState: posts.getInitialState({ tick: -1, size: 0 }),
  reducers: {
    seedLoad: (state, { payload }: PayloadAction<number>) => {
      state.tick = 0;
      state.size = payload;
    },
    loaded: (
      state,
      { payload }: PayloadAction<{ tick: number; posts: Post[] }>
    ) => ({
      ...posts.setAll(posts.getInitialState(), payload.posts),
      tick: payload.tick,
      size: state.size,
    }),
  },
});

export const { seedLoad } = slice.actions;
export const load = slice.reducer;

type State = { load: ReturnType<typeof load> };

const refresh = (tick: number) => async (
  dispatch: (action: ReturnType<typeof slice.actions.loaded>) => unknown,
  getState: () => State
) => {
  const response = await fetch(`/posts/${getState().load.size}`);
  dispatch(slice.actions.loaded({ tick, posts: await response.json() }));
};

export const loadThunks = {
  refresh: createWorkerThunk("refresh", refresh),
} as const;

const feed = createSelector(
  posts.getSelectors<State>((s) => s.load).selectAll,
  (state: State) => state.load.tick,
  (all, tick) => ({
    tick,
    count: all.length,
    top: [...all].sort((a, b) => b.likes - a.likes || a.id - b.id).slice(0, 20),
  })
);

export const loadSelectors = {
  feed: createWorkerSelector("feed", feed),
} as const;
