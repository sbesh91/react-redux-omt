import { Signal, useSignal } from "@preact/signals-react";
import { Action } from "redux";
import useDeepCompareEffect from "use-deep-compare-effect";
import {
  FunctionParameters,
  SelectorFunction,
  SelectorReference,
  SelectorReturn,
  WorkerSelector,
} from "./types";

let worker: Worker | undefined;
const subscribers = new Map<string, (value: unknown) => void>();

function initializeWorkerStoreListener(w: Worker) {
  worker = w;

  w.addEventListener(
    "message",
    ({ data }: MessageEvent<SelectorReturn<unknown>[]>) => {
      data.forEach(({ uuid, value }) => subscribers.get(uuid)?.(value));
    }
  );
}

let flushQueued = false;

function subscribe(
  selector: SelectorReference,
  onValue: (value: unknown) => void
) {
  const uuid = crypto.randomUUID();
  subscribers.set(uuid, onValue);
  worker?.postMessage({ type: "subscribe", uuid, selector });

  // React runs the effects of one commit together, so everything that mounted
  // with this component gets its first value in the same message.
  if (!flushQueued) {
    flushQueued = true;
    queueMicrotask(() => {
      flushQueued = false;
      worker?.postMessage({ type: "flush" });
    });
  }

  return () => {
    subscribers.delete(uuid);
    worker?.postMessage({ type: "unsubscribe", uuid });
  };
}

function dispatch(action: Action) {
  worker?.postMessage({ type: "dispatch", action });
}

function useWorkerSelector<
  Fn extends SelectorFunction<Parameters<Fn>[0], ReturnType<Fn>>,
  Params extends FunctionParameters<Fn>,
  Return extends ReturnType<Fn>,
  RequiredParams extends [Params[0]] extends [undefined]
    ? {}
    : { params: Params },
  Options extends { defaultValue: Return } & RequiredParams,
>(selector: WorkerSelector<Fn>, options: Options): Signal<Return>;

function useWorkerSelector<
  Fn extends SelectorFunction<Parameters<Fn>[0], ReturnType<Fn>>,
  Params extends FunctionParameters<Fn>,
  Return extends ReturnType<Fn>,
  RequiredParams extends [Params[0]] extends [undefined]
    ? {}
    : { params: Params },
  Options extends { defaultValue?: Return } & RequiredParams
>(selector: WorkerSelector<Fn>, options?: Options): Signal<Return | undefined>;

function useWorkerSelector<
  Fn extends SelectorFunction<Parameters<Fn>[0], ReturnType<Fn>>,
  Return extends ReturnType<Fn>,
  Params extends FunctionParameters<Fn>,
  RequiredParams extends [Params[0]] extends [undefined]
    ? {}
    : { params: Params },
  Options extends { defaultValue?: Return } & RequiredParams
>(selector: WorkerSelector<Fn>, options?: Options): Signal<Return | undefined> {
  const defaultValue = options?.defaultValue;
  const params = options && "params" in options ? options.params : [];
  const state = useSignal(defaultValue);

  useDeepCompareEffect(
    () =>
      subscribe({ selector: selector.name, params }, (value) => {
        state.value = value as Return;
      }),
    [selector, params]
  );

  return state;
}

export {
  subscribe,
  subscribers,
  useWorkerSelector,
  initializeWorkerStoreListener,
  dispatch,
};
