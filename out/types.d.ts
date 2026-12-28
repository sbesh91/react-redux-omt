import { Action } from "@reduxjs/toolkit";
export type MessageType = {
    type: "dispatch";
    action: Action | WorkerThunkAction;
} | {
    type: "subscriptions";
    add: Subscription[];
    remove: number[];
};
export type Subscription = {
    id: number;
    selector: string;
    params: ReadonlyArray<unknown>;
};
export type SelectorReturn<T> = {
    id: number;
    value: T;
};
export interface WorkerValue<T> {
    readonly value: T;
}
export declare const WORKER_THUNK = "react-redux-omt/thunk";
export type WorkerThunkAction = {
    type: typeof WORKER_THUNK;
    name: string;
    args: unknown[];
};
type ThunkDispatch = (action: Action | ((...args: any[]) => unknown)) => any;
export type ThunkFunction<Args extends any[] = any[]> = (...args: Args) => (dispatch: ThunkDispatch, getState: () => any) => unknown;
export interface WorkerThunk<Args extends any[] = any[]> {
    (...args: Args): WorkerThunkAction;
    fn: ThunkFunction<Args>;
}
export type SelectorFunction<T = unknown, K = unknown> = (state: T, ...params: any[]) => K;
export interface WorkerSelector<T> {
    name: string;
    fn: T;
}
export type FunctionParameters<T extends SelectorFunction> = [Parameters<T>[1]] | [Parameters<T>[1], Parameters<T>[2]] | [Parameters<T>[1], Parameters<T>[2], Parameters<T>[3]] | [Parameters<T>[1], Parameters<T>[2], Parameters<T>[3], Parameters<T>[4]] | [
    Parameters<T>[1],
    Parameters<T>[2],
    Parameters<T>[3],
    Parameters<T>[4],
    Parameters<T>[5]
];
export {};
