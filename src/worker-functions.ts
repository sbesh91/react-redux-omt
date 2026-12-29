import { ToolkitStore } from "@reduxjs/toolkit/dist/configureStore";
import {
  MessageType,
  SelectorFunction,
  SelectorReturn,
  Subscription,
  ThunkFunction,
  WORKER_THUNK,
  WorkerSelector,
  WorkerThunk,
  WorkerThunkAction,
} from "./types";

const listeners = new Map<number, Subscription>();
const lastSent = new Map<number, unknown>();

function initializeWorkerStore<T>(
  store: ToolkitStore<T>,
  selectors: Record<string, WorkerSelector<SelectorFunction<T>>>,
  thunks: Record<string, WorkerThunk> = {}
) {
  addEventListener("message", ({ data }: MessageEvent<MessageType>) => {
    switch (data.type) {
      case "dispatch":
        dispatch(data.action);
        break;
      case "subscriptions":
        data.remove.forEach((id) => {
          listeners.delete(id);
          lastSent.delete(id);
        });
        data.add.forEach((subscription) => {
          listeners.set(subscription.id, subscription);
          lastSent.delete(subscription.id);
        });
        // Results that are due will include these, from the same state.
        if (!resultsDue) sendResults(data.add);
        break;
    }
  });

  // The message to itself arrives after the actions that are already waiting,
  // so a backlog runs the selectors once instead of once per action.
  const { port1, port2 } = new MessageChannel();
  let resultsDue = false;
  port1.onmessage = () => {
    resultsDue = false;
    sendResults(listeners.values());
  };
  store.subscribe(() => {
    if (resultsDue) return;
    resultsDue = true;
    port2.postMessage(null);
  });

  // Thunks get this dispatch too, so one worker thunk can call another.
  function dispatch(action: any): unknown {
    if (action?.type !== WORKER_THUNK) return store.dispatch(action);

    const { name, args } = action as WorkerThunkAction;
    const thunk = thunks[name];
    if (!thunk) {
      throw new Error(
        `No thunk named "${name}" was passed to initializeWorkerStore`
      );
    }
    return thunk.fn(...args)(dispatch, store.getState);
  }

  // One message per batch lets React commit every result in a single render.
  function sendResults(targets: Iterable<Subscription>) {
    const results: SelectorReturn<unknown>[] = [];
    const errors: unknown[] = [];

    for (const { id, selector: name, params } of targets) {
      const selector: SelectorFunction<T> | undefined = selectors?.[name]?.fn;

      if (selector) {
        try {
          const value = selector(store.getState(), ...params);

          if (!lastSent.has(id) || !Object.is(lastSent.get(id), value)) {
            results.push({ id, value });
          }
        } catch (error) {
          errors.push(error);
        }
      }
    }

    try {
      post(results);
    } catch {
      // One result that cannot be cloned must not hold back the others.
      for (const result of results) {
        try {
          post([result]);
        } catch (error) {
          errors.push(error);
        }
      }
    }

    if (errors.length) throw errors[0];
  }
}

function post(results: SelectorReturn<unknown>[]) {
  if (results.length) postMessage(results);
  // Recorded after posting, so results that failed to post are sent again.
  results.forEach(({ id, value }) => lastSent.set(id, value));
}

function createWorkerSelector<T extends SelectorFunction<Parameters<T>[0]>>(
  name: string,
  selector: T
): WorkerSelector<T> {
  return {
    name,
    fn: selector,
  };
}

/** The name must match the key the thunk has in the object passed to `initializeWorkerStore`. */
function createWorkerThunk<Fn extends ThunkFunction>(
  name: string,
  thunk: Fn
): WorkerThunk<Parameters<Fn>> {
  return Object.assign(
    (...args: Parameters<Fn>): WorkerThunkAction => ({ type: WORKER_THUNK, name, args }),
    { fn: thunk }
  );
}

export { initializeWorkerStore, createWorkerSelector, createWorkerThunk };
