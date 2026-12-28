import {
  initializeWorkerStoreListener,
  subscribe,
  subscribers,
  dispatch,
} from "../src/main-thread-functions";
import * as assert from "assert";
import "mocha";
import { Worker } from "./helpers";

describe("initialize worker store listener", () => {
  const worker = new Worker() as any;

  beforeEach(() => {
    subscribers.clear();
    initializeWorkerStoreListener(worker);
  });

  it("should construct a worker", () => {
    assert.ok(worker, "worker must be defined");
  });

  it("should deliver each result only to the subscriber it is addressed to", () => {
    const received: unknown[] = [];
    subscribers.set("a", (value) => received.push(["a", value]));
    subscribers.set("b", (value) => received.push(["b", value]));

    worker.onmessage({ data: [{ uuid: "b", value: 1 }] });

    assert.deepStrictEqual(received, [["b", 1]]);
  });

  it("should ignore messages for a subscriber that is gone", () => {
    assert.doesNotThrow(() =>
      worker.onmessage({ data: [{ uuid: "gone", value: 1 }] })
    );
  });

  it("should ask for first values once per batch of subscriptions", async () => {
    const sent: { type: string }[] = [];
    initializeWorkerStoreListener({
      addEventListener() {},
      postMessage: (message: { type: string }) => sent.push(message),
    } as any);

    const first = { selector: "one", params: [] };
    const unsubscribe = subscribe(first, () => {});
    subscribe({ selector: "two", params: [1] }, () => {});
    await Promise.resolve();
    unsubscribe();
    subscribe(first, () => {});
    await Promise.resolve();

    assert.deepStrictEqual(
      sent.map(({ type }) => type),
      ["subscribe", "subscribe", "flush", "unsubscribe", "subscribe", "flush"]
    );
    assert.strictEqual(subscribers.size, 2);
  });

  it("dispatch should send actions to the worker", () => {
    const sent: unknown[] = [];
    initializeWorkerStoreListener({
      addEventListener() {},
      postMessage: (message: unknown) => sent.push(message),
    } as any);

    dispatch({ type: "test" });

    assert.deepStrictEqual(sent, [
      { type: "dispatch", action: { type: "test" } },
    ]);
  });
});
