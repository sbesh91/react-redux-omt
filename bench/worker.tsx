import {
  dispatch,
  initializeWorkerStoreListener,
  useWorkerSelector,
} from "../src";
import { install } from "./harness";
import { selectors } from "./store";

initializeWorkerStoreListener(
  new Worker(new URL("worker-store.ts", import.meta.url), { type: "module" })
);

install({
  dispatch,
  useValue: (selector, params) =>
    useWorkerSelector(selectors[selector] as any, { params } as any).value,
  wrap: (children) => children,
});
