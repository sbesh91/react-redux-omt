import toolkit from "@reduxjs/toolkit";
import {
  createWorkerSelector,
  createWorkerThunk,
  initializeWorkerStore,
} from "../src";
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
    MessageChannel: scope.MessageChannel,
  };
  let tasks: (() => void)[];
  let sent: unknown[];
  let receive: (message: unknown) => void;

  let waiting: { id: string; selector: string; params: number[] }[];

  const load = createWorkerThunk(
    "load",
    (by: number, times: number) => async (dispatch, getState) => {
      await Promise.resolve();
      for (let i = 0; i < by * times; i++) dispatch({ type: "loaded" });
      return getState();
    }
  );
  const nested = createWorkerThunk("nested", () => (dispatch) => {
    dispatch(load(1, 2));
  });

  beforeEach(() => {
    waiting = [];
    sent = [];
    tasks = [];
    scope.MessageChannel = class {
      port1 = { onmessage: () => {} };
      port2 = { postMessage: () => tasks.push(() => this.port1.onmessage()) };
    };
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
      },
      { load, nested }
    );
  });

  afterEach(() => {
    receive({ type: "subscriptions", add: [], remove: ["a", "b", "c"] });
    Object.assign(scope, original);
  });

  const subscribe = (id: string, selector: string, params: number[] = []) =>
    waiting.push({ id, selector, params });

  const flush = () =>
    receive({ type: "subscriptions", add: waiting.splice(0), remove: [] });

  /** Runs what the store left for after the messages that were already waiting. */
  const runTasks = () => tasks.splice(0).forEach((task) => task());

  const sentIds = () =>
    (sent as { id: string }[][]).map((batch) =>
      batch.map(({ id }) => id)
    );

  it("should send the first values of every new subscription in one message", () => {
    subscribe("a", "count");
    subscribe("b", "plus", [10]);
    flush();

    assert.deepStrictEqual(sentIds(), [["a", "b"]]);
  });

  it("should stop sending to a subscription that was removed", () => {
    subscribe("a", "count");
    flush();
    sent = [];
    receive({ type: "subscriptions", add: [], remove: ["a"] });
    receive({ type: "dispatch", action: { type: "test" } });
    runTasks();

    assert.deepStrictEqual(sent, []);
  });

  it("should send the value again when a page subscribes again", () => {
    subscribe("a", "fixed");
    flush();
    subscribe("a", "fixed");
    flush();

    assert.deepStrictEqual(sentIds(), [["a"], ["a"]]);
  });

  it("should run a thunk by name with its arguments", async () => {
    subscribe("a", "count");
    flush();
    const start = (sent[0] as { value: number }[])[0]!.value;

    receive({ type: "dispatch", action: structuredClone(load(2, 3)) });
    await new Promise((resolve) => setTimeout(resolve));
    runTasks();

    assert.deepStrictEqual(sent.at(-1), [{ id: "a", value: start + 6 }]);
  });

  it("should let a thunk dispatch another worker thunk", async () => {
    subscribe("a", "count");
    flush();
    const start = (sent[0] as { value: number }[])[0]!.value;

    receive({ type: "dispatch", action: structuredClone(nested()) });
    await new Promise((resolve) => setTimeout(resolve));
    runTasks();

    assert.deepStrictEqual(sent.at(-1), [{ id: "a", value: start + 2 }]);
  });

  it("should name a thunk that was not registered", () => {
    const missing = createWorkerThunk("missing", () => () => {});
    assert.throws(
      () => receive({ type: "dispatch", action: missing() }),
      /missing/
    );
  });

  it("should still send the other results when a selector throws", () => {
    subscribe("a", "count");
    subscribe("b", "broken");
    subscribe("c", "count");

    assert.throws(flush, /broken selector/);
    assert.deepStrictEqual(sentIds(), [["a", "c"]]);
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
    assert.deepStrictEqual(sentIds(), [["a"], ["c"]]);
  });

  it("should send every result of a store change in one message", () => {
    subscribe("a", "count");
    subscribe("b", "plus", [10]);
    flush();
    const start = (sent[0] as { value: number }[])[0]!.value;

    sent = [];
    receive({ type: "dispatch", action: { type: "test" } });
    runTasks();

    assert.deepStrictEqual(sent, [
      [
        { id: "a", value: start + 1 },
        { id: "b", value: start + 11 },
      ],
    ]);
  });

  it("should send only the last result of actions that were waiting together", () => {
    subscribe("a", "count");
    flush();
    const start = (sent[0] as { value: number }[])[0]!.value;

    sent = [];
    for (let i = 0; i < 3; i++) {
      receive({ type: "dispatch", action: { type: "test" } });
    }
    assert.deepStrictEqual(sent, []);
    runTasks();

    assert.deepStrictEqual(sent, [[{ id: "a", value: start + 3 }]]);
  });

  it("should send a new subscription together with the results that are due", () => {
    subscribe("a", "count");
    flush();
    const start = (sent[0] as { value: number }[])[0]!.value;

    sent = [];
    receive({ type: "dispatch", action: { type: "test" } });
    subscribe("b", "count");
    flush();
    runTasks();

    assert.deepStrictEqual(sent, [
      [
        { id: "a", value: start + 1 },
        { id: "b", value: start + 1 },
      ],
    ]);
  });

  it("should skip results that have not changed since they were sent", () => {
    subscribe("a", "count");
    subscribe("b", "fixed");
    flush();
    assert.deepStrictEqual(sentIds(), [["a", "b"]]);

    sent = [];
    receive({ type: "dispatch", action: { type: "test" } });
    runTasks();

    assert.deepStrictEqual(sentIds(), [["a"]]);
  });

  it("should send a result again if posting it failed", () => {
    scope.postMessage = () => {
      throw new Error("could not be cloned");
    };
    subscribe("a", "fixed");
    assert.throws(flush);

    scope.postMessage = (message: unknown) => sent.push(message);
    receive({ type: "dispatch", action: { type: "test" } });
    runTasks();

    assert.deepStrictEqual(sent, [[{ id: "a", value: undefined }]]);
  });

  it("should send nothing when there are no subscribers", () => {
    receive({ type: "dispatch", action: { type: "test" } });
    runTasks();

    assert.deepStrictEqual(sent, []);
  });
});
