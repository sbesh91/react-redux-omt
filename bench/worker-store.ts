import { initializeWorkerStore } from "../src";
import { selectors } from "./state";
import { createStore } from "./store";

initializeWorkerStore(createStore(), selectors);
