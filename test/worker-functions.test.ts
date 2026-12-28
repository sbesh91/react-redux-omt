import toolkit from "@reduxjs/toolkit";
import { createWorkerSelector, initializeWorkerStore } from "../src";
import * as assert from "assert";
import "mocha";

describe("create worker selector", () => {
  it("should return the correct shape", () => {
    const { name, fn } = createWorkerSelector(
      "one",
      (_rootState: unknown) => {}
    );

    assert.strictEqual(name, "one", "Expects name to be unchanged");
    assert.ok(typeof fn === "function", "Expects function type");
  });
});

describe("initialize worker store", () => {
  const scope = globalThis as any;
  const original = {
    addEventListener: scope.addEventListener,
    postMessage: scope.postMessage,
  };
  let sent: unknown[];
  let receive: (message: unknown) => void;

  beforeEach(() => {
    sent = [];
    scope.postMessage = (message: unknown) => sent.push(message);
    scope.addEventListener = (_: string, listener: (event: any) => void) => {
      receive = (data) => listener({ data });
    };
    initializeWorkerStore(
      toolkit.configureStore({ reducer: (state: number = 0) => state + 1 }),
      {
        count: createWorkerSelector("count", (state: number) => state),
        plus: createWorkerSelector(
          "plus",
          (state: number, n: number) => state + n
        ),
        broken: createWorkerSelector("broken", (_: number) => {
          throw new Error("broken selector");
        }),
        fixed: createWorkerSelector("fixed", (_: number) => undefined),
      }
    );
  });

  afterEach(() => {
    receive({ type: "unsubscribe", uuid: "a" });
    receive({ type: "unsubscribe", uuid: "b" });
    receive({ type: "unsubscribe", uuid: "c" });
    Object.assign(scope, original);
  });

  const subscribe = (uuid: string, selector: string, params: number[] = []) =>
    receive({ type: "subscribe", uuid, selector: { selector, params } });

  const flush = () => receive({ type: "flush" });

  const sentUuids = () =>
    (sent as { uuid: string }[][]).map((batch) =>
      batch.map(({ uuid }) => uuid)
    );

  it("should send the first values of every new subscription in one message", () => {
    subscribe("a", "count");
    subscribe("b", "plus", [10]);
    assert.deepStrictEqual(sent, []);

    flush();
    assert.deepStrictEqual(sentUuids(), [["a", "b"]]);

    flush();
    assert.strictEqual(sent.length, 1, "Expects first values to be sent once");
  });

  it("should not answer a subscription that ended before the flush", () => {
    subscribe("a", "count");
    receive({ type: "unsubscribe", uuid: "a" });
    flush();

    assert.deepStrictEqual(sent, []);
  });

  it("should still send the other results when a selector throws", () => {
    subscribe("a", "count");
    subscribe("b", "broken");
    subscribe("c", "count");

    assert.throws(flush, /broken selector/);
    assert.deepStrictEqual(sentUuids(), [["a", "c"]]);
  });

  it("should still send the other results when one cannot be posted", () => {
    subscribe("a", "count");
    subscribe("b", "fixed");
    subscribe("c", "count");
    scope.postMessage = (batch: { value: unknown }[]) => {
      if (batch.some(({ value }) => value === undefined)) {
        throw new Error("could not be cloned");
      }
      sent.push(batch);
    };

    assert.throws(flush, /could not be cloned/);
    assert.deepStrictEqual(sentUuids(), [["a"], ["c"]]);
  });

  it("should send every result of a store change in one message", () => {
    subscribe("a", "count");
    subscribe("b", "plus", [10]);
    flush();
    const start = (sent[0] as { value: number }[])[0]!.value;

    sent = [];
    receive({ type: "dispatch", action: { type: "test" } });

    assert.deepStrictEqual(sent, [
      [
        { uuid: "a", value: start + 1 },
        { uuid: "b", value: start + 11 },
      ],
    ]);
  });

  it("should skip results that have not changed since they were sent", () => {
    subscribe("a", "count");
    subscribe("b", "fixed");
    flush();
    assert.deepStrictEqual(sentUuids(), [["a", "b"]]);

    sent = [];
    receive({ type: "dispatch", action: { type: "test" } });

    assert.deepStrictEqual(sentUuids(), [["a"]]);
  });

  it("should send a result again if posting it failed", () => {
    scope.postMessage = () => {
      throw new Error("could not be cloned");
    };
    subscribe("a", "fixed");
    assert.throws(flush);

    scope.postMessage = (message: unknown) => sent.push(message);
    receive({ type: "dispatch", action: { type: "test" } });

    assert.deepStrictEqual(sent, [[{ uuid: "a", value: undefined }]]);
  });

  it("should send nothing when there are no subscribers", () => {
    receive({ type: "dispatch", action: { type: "test" } });

    assert.deepStrictEqual(sent, []);
  });
});
