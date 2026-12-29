# React Redux off the main thread (omt)

`react-redux` is a great library for state management. At a certain point, you may want to store an awful lot of data in redux. This can lead to storing lots of memory on the main thread. With this in mind, I constructed a few functions that will help you move your redux store off the main thread and into a worker

![Bar chart of main thread work per update for fifteen real-world screens, comparing react-redux with react-redux-omt](bench/results.svg)

The worker helps when reducers and selectors do real work over a lot of data. It helps most when [loading data](#load-data-in-the-worker), because parsing the response moves off the main thread too. It makes no clear difference when the store is small or rendering is most of the cost. Small updates can arrive a fraction of a millisecond later, and a page that shows around a thousand new connected components at once costs about a tenth more main thread work and takes a few milliseconds longer to fill in. See [Limits](#limits) before adopting it and [Benchmarks](#benchmarks) for how this is measured.

## Install

```
npm i react-redux-omt
```

It needs React 18 or later. Build the page and the worker with the same version of this library, since they talk to each other.

## Demo

[Workspace](https://sbesh91.github.io/react-redux-omt/workspace/) is a full issue tracker, see [Workspace demo](#workspace-demo). [Counter](https://sbesh91.github.io/react-redux-omt/counter/) is the small example used below. The [website](https://sbesh91.github.io/react-redux-omt/) gives an overview; its source is in `site`.

## Typical Redux configuration

```typescript
const rootReducer = combineReducers({
  counterSliceReducer,
});

const init: RootState = {
  counterSliceReducer: counterStoreState,
};

const store = configureStore({
  reducer: rootReducer,
  preloadedState: init,
});

/* 
After configuration of your store, call this to set up worker events and subscriptions 
*/
initializeWorkerStore(store, selectors);
```

## Write your actions as usual

```typescript
export let counterStoreState: CounterSliceState = {
  counter: 0,
};

export const counterSlice = createSlice({
  name: "counter",
  initialState: counterStoreState,
  reducers: {
    increment: produce(
      (draft: CounterSliceState, action: PayloadAction<number>) => {
        draft.counter += action.payload;
      }
    ),
    decrement: produce(
      (draft: CounterSliceState, action: PayloadAction<number>) => {
        draft.counter -= action.payload;
      }
    ),
  },
});

export const { increment, decrement } = counterSlice.actions;
export const counterSliceReducer = counterSlice.reducer;
```

## Write your selectors as usual

```typescript
function cacheByValue<T>(_: RootState, val: T) {
  return "" + val || "";
}

function one(state: RootState) {
  return state.counterSliceReducer.counter;
}

function two(state: RootState, hello: string) {
  return `${hello} ${one(state) / 2}`;
}

const three = createSelector(
  one,
  (state: RootState) => state,
  (res, state) => {
    return res + state.counterSliceReducer.counter * 2;
  }
);

const four = createCachedSelector(
  (state: RootState) => state,
  (_: RootState, val: number) => val,
  three,
  (_, val, res) => {
    return res * 3 - val;
  }
)({
  keySelector: cacheByValue,
  cacheObject: new LruMapCache({ cacheSize: 5 }),
});

function five(state: RootState, one: number, two: number, three: string) {
  return `${three}: ${state.counterSliceReducer.counter}, sum: ${one + two}`;
}

/* 
Here's our little glue code.
Your selectors must be stored in an object like this.
The string passed as the first parameter to `createWorkerSelector` must match the json key exactly.
*/
export const selectors = {
  one: createWorkerSelector("one", one),
  two: createWorkerSelector("two", two),
  three: createWorkerSelector("three", three),
  four: createWorkerSelector("four", four),
  five: createWorkerSelector("five", five),
} as const;
```

## Putting it all together in React

Two of our functions are used here.

- `useWorkerSelector`
- `dispatch`

`useWorkerSelector` is my version of `useSelector`. The api is designed to have the user pass a reference to your selector function and the parameters it requires to run. This way, we can avoid the problem of sending a function over to our worker thread since we can look up the selector by name on the worker side.

It returns an object whose `value` is the current result. Until the worker first replies, `value` is the `defaultValue`, or `undefined` without one. When `params` change, the last value stays until the new one arrives. Components that read the same selector with the same params share one subscription, and a value stays up to date for at least five seconds after its last component unmounts, so going back to a page shows it right away.

`dispatch` is the same basic function as `useDispatch` gives you, but without the hook to get a reference to it. You can pass your exported actions to it exactly as you would with `useDispatch` and `react-redux` on the main thread

Every action runs in order. When several are waiting in the worker, the selectors run once after them, so the page gets the latest values and may not see the ones in between.

```typescript
const CounterDemo = () => {
  const one = useWorkerSelector(selectors.one);
  const two = useWorkerSelector(selectors.two, {
    params: ["hello"],
    defaultValue: "",
  });
  const three = useWorkerSelector(selectors.three, {
    params: [1],
  });
  const four = useWorkerSelector(selectors.four, {
    params: [one.value ?? 0],
  });
  const five = useWorkerSelector(selectors.five, {
    params: [2, 4, "world"],
    defaultValue: "initial rendered value",
  });

  return (
    <div>
      <h1>Welcome</h1>
      <p>The current counter is: {one.value}</p>
      <p>A modification of that value is: {two.value}</p>
      <p>What about a different modification: {three.value}</p>
      <p>Here's yet another different modification: {four.value}</p>
      <p>{five.value}</p>
      <button onClick={() => dispatch(increment(2))}>+</button>
      <button onClick={() => dispatch(decrement(2))}>-</button>
    </div>
  );
};
```

## Last but not least, configure your worker

Our function `initializeWorkerStoreListener` starts the message listener from the main thread side, so that when you send actions for `dispatch` or subscribed to selectors you'll receive responses just as you would from a normal `react-redux` configuration

```typescript
const worker = new Worker(new URL("store.ts", import.meta.url), {
  type: "module",
});
initializeWorkerStoreListener(worker);
```

## Load data in the worker

Wrap a thunk with `createWorkerThunk` and it runs in the worker, so fetching and parsing a response never touch the main thread. As with selectors, the name must match the key.

```typescript
const loadPosts = (page: number) => async (dispatch, getState: () => RootState) => {
  const response = await fetch(`/posts?page=${page}`);
  dispatch(postsLoaded(await response.json()));
};

export const thunks = {
  loadPosts: createWorkerThunk("loadPosts", loadPosts),
} as const;

// In the worker
initializeWorkerStore(store, selectors, thunks);

// In a component
dispatch(thunks.loadPosts(2));
```

The arguments are copied to the worker, so they must be plain data. `dispatch` returns nothing: keep loading and error state in the store and read it with a selector. An error the thunk does not catch shows up in the worker's console.

## Text inputs

Keep the text in component state while someone edits it, and dispatch each change to the store.

```typescript
function NameField({ id }: { id: number }) {
  const saved = useWorkerSelector(selectors.name, { params: [id] }).value;
  // Undefined until the worker first replies
  if (saved === undefined) return null;
  return <NameInput id={id} initial={saved} />;
}

function NameInput({ id, initial }: { id: number; initial: string }) {
  const [text, setText] = useState(initial);
  return (
    <input
      value={text}
      onChange={(e) => {
        setText(e.target.value);
        dispatch(nameChanged({ id, name: e.target.value }));
      }}
    />
  );
}

// The key gives each record its own input
<NameField key={id} id={id} />;
```

- An input whose `value` comes straight from `useWorkerSelector` loses characters, because React puts the old value back before the worker can answer.
- Put `key={id}` on the component that calls `useWorkerSelector`, as above. That hook keeps its last value until the new one arrives, so a key further down starts the input with the previous record's text.
- To reset a form, keep a counter in the store that the reset action increments, read it in `NameField`, and use it as the `key` of `NameInput`.
- Change what someone types, such as making it uppercase, in `onChange` before calling `setText`.

## Limits

- **Text inputs:** the input has to own its text, see [Text inputs](#text-inputs).
- **Thunks:** `dispatch` accepts plain actions and [worker thunks](#load-data-in-the-worker). Other functions cannot be sent to a worker.
- **Browser APIs:** worker thunks have `fetch` and `indexedDB`, but no `window`, `document`, or `localStorage`.
- **RTK Query:** its React hooks, such as `useGetPostsQuery`, need a store on the main thread.

## Workspace demo

[The workspace](https://sbesh91.github.io/react-redux-omt/workspace/) is an issue tracker, similar to Linear, with 300,000 issues and simulated teammates who keep changing them. It switches between a `react-redux` store on the main thread and this library's worker store while it runs, and keeps your changes when it does. The performance pane charts frame rate and update latency, so you can compare the two while you use the app. There is no sign-in, and a reload starts over.

Add `?store=main` to start on the main thread, or `?size=50000` for a smaller workspace. The code is in `demo/workspace`. To run it locally:

```
npm run demo
npm run serve
```

Then open `http://localhost:8080/workspace/`.

## Benchmarks

`npm run bench` runs the same store, selectors, and components in headless Chrome twice: once with `react-redux` on the main thread and once with this library. It writes [bench/RESULTS.md](bench/RESULTS.md) and the chart at the top of this page.

```
npm run bench -- derive fanout-one --runs=1 --dispatches=10
```

It then repeats the largest size of each screen with the CPU slowed 4x, to show what someone on a slower machine gets:

![Bar chart of main thread work per update on a CPU slowed 4x, comparing react-redux with react-redux-omt](bench/results-slow.svg)

The gap grows in both directions. Loading 50,000 posts keeps the main thread busy for about 200 ms on the main thread store and 3 ms with the worker. Showing 1,000 new connected components costs about a quarter more main thread work with the worker, and takes about 45 ms instead of 22 ms to fill in.

There are three groups of scenarios. The chart shows the first two:

- **Real-world screens** are small Redux Toolkit apps with several slices, normalized data, and memoized selectors: product search, a scrolling data grid, live prices, chat, a task board, a page switch, a paged list, loading data, and a form. They are driven through the page by typing, scrolling, and clicking.
- **A workspace** is one issue tracker, similar to Linear, holding three years of work by 1,000 people: 300,000 issues and 600,000 comments, with their teams, projects, cycles, and labels. Each scenario is one thing people do in it: `workspace-load`, `workspace-sync`, `workspace-filter`, `workspace-team`, `workspace-issue`, and `workspace-status`. Its reducer copies tables by hand, because Immer needs tens of milliseconds to copy one with 300,000 entries, which would slow every change in both stores.
- **Single costs** repeat one component to isolate one thing, such as a slow selector or many subscribers.

The slowed runs pause and resume the whole page process, so the worker is slowed as much as the page. Chrome's own CPU throttling leaves workers at full speed, which would flatter this library. The run first times a loop on both threads and fails if either is more than 20% away from the requested slowdown. This imitates a slower CPU, not one with fewer cores, less cache, or less memory. `--slowdown=6` changes the rate and `--slowdown=1` skips these runs. They are always skipped on Windows, and they keep one core busy.

A full run takes about 15 minutes; keep the computer awake. Naming scenarios runs only those and leaves the saved results alone. Set `CHROME_PATH` if Chrome is not in its default location.

- **Main thread busy** is Chrome's own count of main thread task time per dispatch. This is what the library is meant to reduce.
- **Blocked** is the part of long tasks beyond 50 ms, when the page cannot respond to input.
- **Update latency** is the time from an update being due to the page showing it.
- **Main heap** is the main thread's JavaScript heap after garbage collection. The worker's own heap is not included.

Scenarios live in `bench/scenarios.ts`, and the screens in `bench/apps`. Every page load is a fresh tab, and the run fails if the two modes end with different UI state.
