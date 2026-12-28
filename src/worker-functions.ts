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
        sendResults([[data.uuid, data.selector]]);
        break;
      case "unsubscribe":
        listeners.delete(data.uuid);
        lastSent.delete(data.uuid);
        break;
    }
  });

  store.subscribe(() => {
    sendResults(listeners);
  });

  // One message per store change lets React commit every result in a single render.
  function sendResults(targets: Iterable<[string, SelectorReference]>) {
    const results: SelectorReturn<unknown>[] = [];

    try {
      for (const [uuid, { selector: name, params }] of targets) {
        const selector: SelectorFunction<T> | undefined = selectors?.[name]?.fn;

        if (selector) {
          const value = selector(store.getState(), ...params);

          if (!lastSent.has(uuid) || !Object.is(lastSent.get(uuid), value)) {
            results.push({ uuid, value });
          }
        }
      }
    } finally {
      // A selector that throws must not hold back the results before it.
      if (results.length) postMessage(results);
      // Recorded after posting, so results that failed to post are sent again.
      results.forEach(({ uuid, value }) => lastSent.set(uuid, value));
    }
  }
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
