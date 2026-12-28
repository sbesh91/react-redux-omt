import { ToolkitStore } from "@reduxjs/toolkit/dist/configureStore";
import {
  SelectorReference,
  MessageType,
  SelectorFunction,
  SelectorReturn,
  WorkerSelector,
} from "./types";

const listeners = new Map<string, SelectorReference>();
const lastSent = new Map<string, unknown>();
// Subscriptions still waiting for their first value.
const pending = new Map<string, SelectorReference>();

function initializeWorkerStore<T>(
  store: ToolkitStore<T>,
  selectors: Record<string, WorkerSelector<SelectorFunction<T>>>
) {
  addEventListener("message", ({ data }: MessageEvent<MessageType>) => {
    switch (data.type) {
      case "dispatch":
        store.dispatch(data.action);
        break;
      case "subscribe":
        listeners.set(data.uuid, data.selector);
        pending.set(data.uuid, data.selector);
        break;
      case "flush": {
        const targets = [...pending];
        pending.clear();
        sendResults(targets);
        break;
      }
      case "unsubscribe":
        listeners.delete(data.uuid);
        pending.delete(data.uuid);
        lastSent.delete(data.uuid);
        break;
    }
  });

  store.subscribe(() => {
    sendResults(listeners);
  });

  // One message per batch lets React commit every result in a single render.
  function sendResults(targets: Iterable<[string, SelectorReference]>) {
    const results: SelectorReturn<unknown>[] = [];
    const errors: unknown[] = [];

    for (const [uuid, { selector: name, params }] of targets) {
      const selector: SelectorFunction<T> | undefined = selectors?.[name]?.fn;

      if (selector) {
        try {
          const value = selector(store.getState(), ...params);

          if (!lastSent.has(uuid) || !Object.is(lastSent.get(uuid), value)) {
            results.push({ uuid, value });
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
  results.forEach(({ uuid, value }) => lastSent.set(uuid, value));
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

export { initializeWorkerStore, createWorkerSelector };
