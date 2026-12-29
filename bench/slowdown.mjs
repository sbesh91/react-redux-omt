// Slows whole processes by pausing them for part of every few milliseconds.
// Chrome's own CPU throttling skips web workers, which would flatter the worker store.
import { isMainThread, Worker, workerData } from "node:worker_threads";

// Work that arrives during a pause starts at the next resume, so tasks shorter than this escape.
const RUN_MS = 0.1;
const STOP = 0;
const DONE = 1;

/** Slows the processes until the returned function is called. A rate of 1 only keeps the CPU awake. */
export function slowDown(pids, rate) {
  const flags = new Int32Array(new SharedArrayBuffer(8));
  const thread = new Worker(new URL(import.meta.url), { workerData: { pids, rate, flags } });
  // Blocks until the thread has resumed every process, so it is safe while exiting.
  const resume = () => {
    process.off("exit", resume);
    Atomics.store(flags, STOP, 1);
    Atomics.wait(flags, DONE, 0, 1000);
  };
  process.on("exit", resume);
  return new Promise((resolve, reject) => {
    thread.once("online", () => resolve(resume));
    thread.once("error", reject);
  });
}

if (!isMainThread) {
  const { pids, rate, flags } = workerData;
  const signal = (name) => {
    for (const pid of pids) {
      try {
        process.kill(pid, name);
      } catch (error) {
        if (error.code !== "ESRCH") throw error; // the process may have exited
      }
    }
  };
  // Sleeping here lets the CPU clock drop, which slows the pages by an unpredictable extra amount.
  const spin = (ms) => {
    const end = performance.now() + ms;
    while (performance.now() < end && !Atomics.load(flags, STOP));
  };
  // Signals take time, so track the pause still owed and let the next rounds make up for it.
  let owed = 0;
  let resumed = performance.now();
  try {
    while (!Atomics.load(flags, STOP)) {
      spin(RUN_MS);
      const paused = performance.now();
      owed += (paused - resumed) * (rate - 1);
      resumed = paused;
      if (owed <= 0) continue;
      signal("SIGSTOP");
      spin(owed);
      signal("SIGCONT");
      resumed = performance.now();
      owed -= resumed - paused;
    }
  } finally {
    signal("SIGCONT");
    Atomics.store(flags, DONE, 1);
    Atomics.notify(flags, DONE);
  }
}
