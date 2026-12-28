import { Action } from "redux";
import { dequal } from "dequal";
import { useRef, useSyncExternalStore } from "react";
import {
  FunctionParameters,
  SelectorFunction,
  SelectorReturn,
  Subscription,
  WorkerSelector,
  WorkerValue,
} from "./types";

/** The value of one selector with one set of params, shared by every component that reads it. */
interface Entry extends Subscription {
  /** Undefined until the worker first replies. */
  get: () => WorkerValue<unknown> | undefined;
  subscribe: (changed: () => void) => () => void;
  receive: (value: unknown) => void;
  /** Set when a component moves to other params, such as the next search query. */
  replaced: boolean;
}

// How long an unused value stays up to date, so returning to a page is instant.
// Entries expire on the second sweep after their last use.
const SWEEP_MS = 5_000;

let worker: Worker | undefined;
let nextId = 0;
const buckets = new Map<string, Entry[]>();
const subscribed = new Map<number, Entry>();

const add = new Map<number, Subscription>();
let remove: number[] = [];
let flushQueued = false;

let unused = new Set<Entry>();
let expiring = new Set<Entry>();
let sweepQueued = false;

function initializeWorkerStoreListener(w: Worker) {
  worker = w;

  w.addEventListener(
    "message",
    ({ data }: MessageEvent<SelectorReturn<unknown>[]>) => {
      data.forEach(({ id, value }) => subscribed.get(id)?.receive(value));
    }
  );

  // Covers components that mounted before the worker was ready.
  subscribed.forEach((entry) => add.set(entry.id, toMessage(entry)));
  remove = [];
  flush();
}

const toMessage = ({ id, selector, params }: Entry): Subscription => ({
  id,
  selector,
  params,
});

function flush() {
  flushQueued = false;
  if (!worker || (!add.size && !remove.length)) return;

  const message = { type: "subscriptions", add: [...add.values()], remove };
  add.clear();
  remove = [];

  try {
    worker.postMessage(message);
  } catch {
    // Params that cannot be cloned must not hold back the other subscriptions.
    const errors: unknown[] = [];
    worker.postMessage({ ...message, add: [] });
    for (const subscription of message.add) {
      try {
        worker.postMessage({ ...message, add: [subscription], remove: [] });
      } catch (error) {
        errors.push(error);
      }
    }
    throw errors[0];
  }
}

// React runs the effects of one commit together, so everything that mounts at
// once subscribes, and gets its first value, in one message.
function queueFlush() {
  if (flushQueued) return;
  flushQueued = true;
  queueMicrotask(flush);
}

function sweep() {
  sweepQueued = false;
  expiring.forEach(forget);
  expiring = unused;
  unused = new Set();
  if (expiring.size) queueSweep();
}

function queueSweep() {
  if (sweepQueued) return;
  sweepQueued = true;
  setTimeout(sweep, SWEEP_MS);
}

function forget(entry: Entry) {
  const key = keyOf(entry.selector, entry.params);
  const others = (buckets.get(key) ?? []).filter((other) => other !== entry);
  if (others.length) buckets.set(key, others);
  else buckets.delete(key);

  // Nothing to undo if the worker was never told about it.
  if (subscribed.delete(entry.id) && !add.delete(entry.id)) {
    remove.push(entry.id);
    queueFlush();
  }
}

// Different params may share a key, `matches` tells them apart.
// shortcut: object params of one selector share a bucket that is searched in
// order, hash them if a selector is ever used with thousands of different ones.
function keyOf(selector: string, params: ReadonlyArray<unknown>) {
  let key = selector;
  for (const param of params) {
    key += typeof param === "object" ? " {}" : ` ${String(param)}`;
  }
  return key;
}

const matches = (
  entry: Entry,
  selector: string,
  params: ReadonlyArray<unknown>
) => entry.selector === selector && dequal(entry.params, params);

function entryFor(selector: string, params: ReadonlyArray<unknown>): Entry {
  const key = keyOf(selector, params);
  const bucket = buckets.get(key) ?? [];
  const existing = bucket.find((entry) => matches(entry, selector, params));
  if (existing) return existing;

  const entry = createEntry(selector, params);
  buckets.set(key, [...bucket, entry]);
  // React may never commit this render, so an entry starts out unused.
  unused.add(entry);
  queueSweep();
  return entry;
}

function createEntry(
  selector: string,
  params: ReadonlyArray<unknown>
): Entry {
  const listeners = new Set<() => void>();
  let current: WorkerValue<unknown> | undefined;

  const entry: Entry = {
    id: ++nextId,
    selector,
    params,
    replaced: false,
    get: () => current,
    receive(received) {
      const value = current ? reuse(current.value, received) : received;
      if (current && Object.is(value, current.value)) return;
      current = { value };
      listeners.forEach((changed) => changed());
    },
    subscribe(changed) {
      listeners.add(changed);
      unused.delete(entry);
      expiring.delete(entry);
      entry.replaced = false;

      if (!subscribed.has(entry.id)) {
        subscribed.set(entry.id, entry);
        add.set(entry.id, toMessage(entry));
        queueFlush();
      }

      return () => {
        listeners.delete(changed);
        if (listeners.size) return;
        if (entry.replaced) {
          forget(entry);
        } else {
          unused.add(entry);
          queueSweep();
        }
      };
    },
  };

  return entry;
}

/**
 * Every value from the worker is a fresh copy. This puts the previous objects
 * back wherever nothing changed, so memoized components do not render again.
 * Changes `next` in place.
 */
function reuse<T>(previous: unknown, next: T): T {
  try {
    return reuseDeep(previous, next);
  } catch (error) {
    // A circular value overflows the stack. Nothing inside it was changed yet.
    if (error instanceof RangeError) return next;
    throw error;
  }
}

const isPlain = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" &&
  value !== null &&
  Object.getPrototypeOf(value) === Object.prototype;

function reuseDeep(previous: any, next: any): any {
  if (Object.is(previous, next)) return previous;

  const arrays = Array.isArray(previous) && Array.isArray(next);
  if (!arrays && !(isPlain(previous) && isPlain(next))) return next;

  const keys = Object.keys(next);
  let equal =
    keys.length === Object.keys(previous).length &&
    (!arrays || previous.length === next.length);

  for (const key of keys) {
    if (!Object.prototype.hasOwnProperty.call(previous, key)) {
      equal = false;
      continue;
    }
    const value = reuseDeep((previous as any)[key], (next as any)[key]);
    (next as any)[key] = value;
    if (!Object.is(value, (previous as any)[key])) equal = false;
  }

  return equal ? previous : next;
}

/** Sends an action, or a call to a worker thunk, to the store in the worker. */
function dispatch(action: Action) {
  // Subscriptions made before this action must reach the worker before it.
  flush();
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
>(selector: WorkerSelector<Fn>, options: Options): WorkerValue<Return>;

function useWorkerSelector<
  Fn extends SelectorFunction<Parameters<Fn>[0], ReturnType<Fn>>,
  Params extends FunctionParameters<Fn>,
  Return extends ReturnType<Fn>,
  RequiredParams extends [Params[0]] extends [undefined]
    ? {}
    : { params: Params },
  Options extends { defaultValue?: Return } & RequiredParams
>(selector: WorkerSelector<Fn>, options?: Options): WorkerValue<Return | undefined>;

function useWorkerSelector(
  selector: WorkerSelector<SelectorFunction>,
  {
    params = [],
    defaultValue,
  }: { params?: ReadonlyArray<unknown>; defaultValue?: unknown } = {}
): WorkerValue<unknown> {
  const previous = useRef<Entry>();
  let entry = previous.current;
  if (!entry || !matches(entry, selector.name, params)) {
    if (entry) entry.replaced = true;
    entry = previous.current = entryFor(selector.name, params);
  }

  // The last value stays until the value for new params arrives.
  const last = useRef<WorkerValue<unknown>>({ value: defaultValue });
  const current = useSyncExternalStore(entry.subscribe, entry.get, entry.get);
  if (current) last.current = current;
  return last.current;
}

export {
  dispatch,
  entryFor,
  initializeWorkerStoreListener,
  reuse,
  useWorkerSelector,
};
