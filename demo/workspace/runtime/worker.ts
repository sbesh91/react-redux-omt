import { initializeWorkerStore } from "../../../src";
import { createReport, createStore, instrumentedSelectors, nameIn, thunks } from "./store";

export type Connect = { type: "connect"; store: number; port: MessagePort };

// A failed load rejects, and the page only hears about errors.
addEventListener("unhandledrejection", ({ reason }) => {
  throw reason;
});

// The page sends this first, before anything meant for the library.
addEventListener("message", function connect({ data }: MessageEvent<Connect>) {
  if (data.type !== "connect") return;
  removeEventListener("message", connect);

  // The library owns the worker's own channel, so timings go through a port.
  const report = createReport((timings) => data.port.postMessage(timings));
  const selectors = Object.entries(instrumentedSelectors(report));
  initializeWorkerStore(
    createStore(report),
    Object.fromEntries(selectors.map(([name, s]) => [nameIn(data.store, name), s])),
    thunks
  );
});
