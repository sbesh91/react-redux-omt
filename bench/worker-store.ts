import { initializeWorkerStore } from "../src";
import { createStore, selectors, thunks } from "./store";

initializeWorkerStore(createStore(), selectors, thunks);
