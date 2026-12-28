import { ToolkitStore } from "@reduxjs/toolkit/dist/configureStore";
import { SelectorFunction, ThunkFunction, WorkerSelector, WorkerThunk } from "./types";
declare function initializeWorkerStore<T>(store: ToolkitStore<T>, selectors: Record<string, WorkerSelector<SelectorFunction<T>>>, thunks?: Record<string, WorkerThunk>): void;
declare function createWorkerSelector<T extends SelectorFunction<Parameters<T>[0]>>(name: string, selector: T): WorkerSelector<T>;
declare function createWorkerThunk<Fn extends ThunkFunction>(name: string, thunk: Fn): WorkerThunk<Parameters<Fn>>;
export { initializeWorkerStore, createWorkerSelector, createWorkerThunk };
