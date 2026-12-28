import { Action } from "redux";
import { FunctionParameters, SelectorFunction, Subscription, WorkerSelector, WorkerValue } from "./types";
interface Entry extends Subscription {
    get: () => WorkerValue<unknown> | undefined;
    subscribe: (changed: () => void) => () => void;
    receive: (value: unknown) => void;
    replaced: boolean;
}
declare function initializeWorkerStoreListener(w: Worker): void;
declare function entryFor(selector: string, params: ReadonlyArray<unknown>): Entry;
declare function reuse<T>(previous: unknown, next: T): T;
declare function dispatch(action: Action): void;
declare function useWorkerSelector<Fn extends SelectorFunction<Parameters<Fn>[0], ReturnType<Fn>>, Params extends FunctionParameters<Fn>, Return extends ReturnType<Fn>, RequiredParams extends [Params[0]] extends [undefined] ? {} : {
    params: Params;
}, Options extends {
    defaultValue: Return;
} & RequiredParams>(selector: WorkerSelector<Fn>, options: Options): WorkerValue<Return>;
declare function useWorkerSelector<Fn extends SelectorFunction<Parameters<Fn>[0], ReturnType<Fn>>, Params extends FunctionParameters<Fn>, Return extends ReturnType<Fn>, RequiredParams extends [Params[0]] extends [undefined] ? {} : {
    params: Params;
}, Options extends {
    defaultValue?: Return;
} & RequiredParams>(selector: WorkerSelector<Fn>, options?: Options): WorkerValue<Return | undefined>;
export { dispatch, entryFor, initializeWorkerStoreListener, reuse, useWorkerSelector, };
