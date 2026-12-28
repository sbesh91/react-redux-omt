import {
  dispatch,
  entryFor,
  initializeWorkerStoreListener,
  reuse,
} from "../src/main-thread-functions";
import * as assert from "assert";
import "mocha";

describe("main thread functions", () => {
  const original = globalThis.setTimeout;
  let sent: any[];
  let receive: (results: { id: number; value: unknown }[]) => void;
  let timers: (() => void)[] = [];
  let count = 0;
  /** A selector name no other test has used, because entries are kept between tests. */
  let name: string;

  const connect = (postMessage = (message: unknown) => void sent.push(message)) =>
    initializeWorkerStoreListener({
      addEventListener: (_: string, listener: (event: any) => void) => {
        receive = (data) => listener({ data });
      },
      postMessage,
    } as any);

  const flushed = () => Promise.resolve();
  const noop = () => {};

  beforeEach(async () => {
    name = `selector-${++count}`;
    (globalThis as any).setTimeout = (callback: () => void) =>
      timers.push(callback);
    // Expires whatever the last test left behind.
    while (timers.length) timers.shift()!();
    sent = [];
    connect();
    await flushed();
    sent = [];
  });

  afterEach(() => {
    globalThis.setTimeout = original;
  });

  describe("subscriptions", () => {
    it("should subscribe everything that mounts together in one message", async () => {
      entryFor(name, [1]).subscribe(noop);
      entryFor(name, [2]).subscribe(noop);
      await flushed();

      assert.strictEqual(sent.length, 1);
      assert.strictEqual(sent[0].type, "subscriptions");
      assert.deepStrictEqual(
        sent[0].add.map(({ selector, params }: any) => [selector, params]),
        [
          [name, [1]],
          [name, [2]],
        ]
      );
    });

    it("should share one subscription between equal selectors and params", async () => {
      let updates = 0;
      const first = entryFor(name, [{ a: 1 }, "x"]);
      const second = entryFor(name, [{ a: 1 }, "x"]);
      first.subscribe(() => updates++);
      second.subscribe(() => updates++);
      await flushed();

      assert.strictEqual(sent[0].add.length, 1);
      receive([{ id: sent[0].add[0].id, value: 5 }]);
      assert.strictEqual(updates, 2);
      assert.deepStrictEqual(second.get(), { value: 5 });
    });

    it("should keep different params apart", () => {
      const entries = [
        [],
        [1],
        ["1"],
        [null],
        [undefined],
        ["a", "b"],
        ['a","b'],
        [{ a: 1 }],
        [{ a: 2 }],
        [new Map([[1, 1]])],
        [new Map([[1, 2]])],
      ].map((params) => entryFor(name, params));

      assert.strictEqual(new Set(entries).size, entries.length);
    });

    it("should tell a subscriber only about its own value", async () => {
      const updated: string[] = [];
      entryFor(name, ["a"]).subscribe(() => updated.push("a"));
      entryFor(name, ["b"]).subscribe(() => updated.push("b"));
      await flushed();

      receive([{ id: sent[0].add[1].id, value: 1 }]);
      assert.deepStrictEqual(updated, ["b"]);
    });

    it("should tell a value of undefined apart from no value yet", async () => {
      const entry = entryFor(name, []);
      entry.subscribe(noop);
      await flushed();
      assert.strictEqual(entry.get(), undefined);

      receive([{ id: sent[0].add[0].id, value: undefined }]);
      assert.deepStrictEqual(entry.get(), { value: undefined });
    });

    it("should ignore results for a subscription that is gone", () => {
      assert.doesNotThrow(() => receive([{ id: -1, value: 1 }]));
    });

    it("should still have the value when a component comes back", async () => {
      const unsubscribe = entryFor(name, []).subscribe(noop);
      await flushed();
      receive([{ id: sent[0].add[0].id, value: 1 }]);
      unsubscribe();
      receive([{ id: sent[0].add[0].id, value: 2 }]);

      const entry = entryFor(name, []);
      assert.deepStrictEqual(entry.get(), { value: 2 });
      entry.subscribe(noop);
      await flushed();
      assert.strictEqual(sent.length, 1, "Expects no second subscription");
    });

    it("should unsubscribe once nothing has used a value for a while", async () => {
      const kept = entryFor(name, ["kept"]);
      kept.subscribe(noop);
      const gone = entryFor(name, ["gone"]);
      gone.subscribe(noop)();
      await flushed();
      const id = sent[0].add[1].id;

      timers.splice(0).forEach((run) => run());
      await flushed();
      assert.strictEqual(sent.length, 1, "Expects a grace period");

      timers.splice(0).forEach((run) => run());
      await flushed();
      assert.deepStrictEqual(sent[1], {
        type: "subscriptions",
        add: [],
        remove: [id],
      });
      assert.notStrictEqual(entryFor(name, ["gone"]), gone);
      assert.strictEqual(entryFor(name, ["kept"]), kept);
    });

    it("should drop a value at once when a component moves to other params", async () => {
      const first = entryFor(name, ["a"]);
      const stopFirst = first.subscribe(noop);
      await flushed();

      first.replaced = true;
      stopFirst();
      const second = entryFor(name, ["b"]);
      const stopSecond = second.subscribe(noop);
      second.replaced = true;
      stopSecond();
      entryFor(name, ["c"]).subscribe(noop);
      await flushed();

      assert.deepStrictEqual(sent[1].remove, [sent[0].add[0].id]);
      assert.deepStrictEqual(
        sent[1].add.map(({ params }: any) => params),
        [["c"]],
        "Expects b, which came and went, never to reach the worker"
      );
    });

    it("should keep values apart when their params only look alike", () => {
      const entries = [
        entryFor(name, [1, 2]),
        entryFor(name, ["1", "2"]),
        entryFor(name, ["1 2"]),
        entryFor(`${name} 1`, [2]),
        entryFor(name, [{ a: 1 }]),
        entryFor(name, [{ a: 2 }]),
        entryFor(name, [null]),
      ];

      assert.equal(new Set(entries).size, entries.length);
      assert.equal(entryFor(name, [{ a: 2 }]), entries[5]);
    });

    it("should subscribe again when a component holds on to an expired entry", async () => {
      const entry = entryFor(name, []);
      timers.splice(0).forEach((run) => run());
      timers.splice(0).forEach((run) => run());

      entry.subscribe(noop);
      await flushed();
      assert.strictEqual(sent[0].add.length, 1);
    });

    it("should still subscribe the others when params cannot be posted", async () => {
      const errors: unknown[] = [];
      const queue = globalThis.queueMicrotask;
      (globalThis as any).queueMicrotask = (run: () => void) =>
        queue(() => {
          try {
            run();
          } catch (error) {
            errors.push(error);
          }
        });
      connect((message: any) => void sent.push(structuredClone(message)));
      await flushed();
      sent = [];

      const bad = entryFor(name, [() => {}]);
      const stop = bad.subscribe(noop);
      entryFor(name, [1]).subscribe(noop);
      await flushed();
      globalThis.queueMicrotask = queue;
      stop();

      assert.deepStrictEqual(
        sent.flatMap(({ add }) => add.map(({ params }: any) => params)),
        [[1]]
      );
      assert.strictEqual(errors.length, 1);
    });

    it("should subscribe everything again on a new worker", async () => {
      entryFor(name, []).subscribe(noop);
      await flushed();
      const [added] = sent[0].add;

      sent = [];
      connect();
      assert.ok(sent[0].add.some(({ id }: any) => id === added.id));
    });
  });

  describe("dispatch", () => {
    it("should send actions to the worker", () => {
      dispatch({ type: "test" });
      assert.deepStrictEqual(sent, [
        { type: "dispatch", action: { type: "test" } },
      ]);
    });

    it("should send waiting subscriptions first", () => {
      entryFor(name, []).subscribe(noop);
      dispatch({ type: "test" });
      assert.deepStrictEqual(
        sent.map(({ type }) => type),
        ["subscriptions", "dispatch"]
      );
    });
  });

  describe("reusing unchanged objects", () => {
    it("should keep the old object when nothing changed", () => {
      const old = { a: [1, { b: 2 }], c: null };
      assert.strictEqual(reuse(old, structuredClone(old)), old);
    });

    it("should replace only what changed", () => {
      const old = { rows: [{ id: 1, n: 1 }, { id: 2, n: 1 }], other: { x: 1 } };
      const next = reuse(old, {
        rows: [{ id: 1, n: 1 }, { id: 2, n: 5 }],
        other: { x: 1 },
      });

      assert.deepStrictEqual(next.rows[1], { id: 2, n: 5 });
      assert.notStrictEqual(next, old);
      assert.strictEqual(next.rows[0], old.rows[0]);
      assert.strictEqual(next.other, old.other);
    });

    it("should notice keys and items that were added, removed, or renamed", () => {
      const pairs: [unknown, unknown][] = [
        [{ a: 1 }, { a: 1, b: 2 }],
        [{ a: 1, b: 2 }, { a: 1 }],
        [{ a: undefined }, { b: undefined }],
        [[1, 2], [1]],
        [[1], [1, 2]],
        [[], {}],
        [null, {}],
        [{ a: 1 }, null],
        [new Date(1), new Date(2)],
        [new Map([[1, 1]]), new Map([[1, 2]])],
      ];
      for (const [old, next] of pairs) {
        const expected = structuredClone(next);
        const result = reuse(old, next);
        assert.notStrictEqual(result, old);
        assert.deepStrictEqual(result, expected);
      }
    });

    it("should pass circular values through", () => {
      const circular = () => {
        const value: any = { name: "loop" };
        value.self = value;
        return value;
      };
      const next = circular();
      assert.strictEqual(reuse(circular(), next), next);
    });
  });
});
