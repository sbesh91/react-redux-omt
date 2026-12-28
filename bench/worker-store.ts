import { initializeWorkerStore } from "../src";
import { createStore, selectors } from "./store";

initializeWorkerStore(createStore(), selectors);
