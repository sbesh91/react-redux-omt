import { Signal, useSignal } from "@preact/signals-react";
import { Action } from "redux";
import useDeepCompareEffect from "use-deep-compare-effect";
import {
  FunctionParameters,
  SelectorFunction,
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

  useDeepCompareEffect(() => {
    const uuid = crypto.randomUUID();
    subscribers.set(uuid, (value) => {
      state.value = value as Return;
    });

    worker?.postMessage({
      type: "subscribe",
      uuid,
      selector: { selector: selector.name, params },
    });

    return () => {
      subscribers.delete(uuid);
      worker?.postMessage({ type: "unsubscribe", uuid });
    };
  }, [selector, params]);

  return state;
}

export {
  subscribers,
  useWorkerSelector,
  initializeWorkerStoreListener,
  dispatch,
};
