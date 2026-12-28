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
        fixed: createWorkerSelector("fixed", (_: number) => undefined),
      }
    );
  });

  afterEach(() => {
    receive({ type: "unsubscribe", uuid: "a" });
    receive({ type: "unsubscribe", uuid: "b" });
    Object.assign(scope, original);
  });

  const subscribe = (uuid: string, selector: string, params: number[] = []) =>
    receive({ type: "subscribe", uuid, selector: { selector, params } });

  it("should send every result of a store change in one message", () => {
    subscribe("a", "count");
    subscribe("b", "plus", [10]);
    const start = (sent[0] as { value: number }[])[0]!.value;
    assert.strictEqual(sent.length, 2, "Expects one reply per subscription");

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
    assert.deepStrictEqual(sent[1], [{ uuid: "b", value: undefined }]);

    sent = [];
    receive({ type: "dispatch", action: { type: "test" } });

    const uuids = (sent as { uuid: string }[][]).map((batch) =>
      batch.map(({ uuid }) => uuid)
    );
    assert.deepStrictEqual(uuids, [["a"]]);
  });

  it("should send a result again if posting it failed", () => {
    scope.postMessage = () => {
      throw new Error("could not be cloned");
    };
    assert.throws(() => subscribe("a", "fixed"));

    scope.postMessage = (message: unknown) => sent.push(message);
    receive({ type: "dispatch", action: { type: "test" } });

    assert.deepStrictEqual(sent, [[{ uuid: "a", value: undefined }]]);
  });

  it("should send nothing when there are no subscribers", () => {
    receive({ type: "dispatch", action: { type: "test" } });

    assert.deepStrictEqual(sent, []);
  });
});
