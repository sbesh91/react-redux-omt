// Usage: npm run bench -- [scenario ...] [--runs=3] [--dispatches=20] [--slowdown=4]
import assert from "node:assert/strict";
import { execFileSync, spawn } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { cpus, tmpdir } from "node:os";
import { basename, join } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { createWorkspace } from "./apps/workspace.data.ts";
import { renderChart } from "./chart.mjs";
import { slowDown } from "./slowdown.mjs";

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    runs: { type: "string", default: "3" },
    dispatches: { type: "string", default: "20" },
    slowdown: { type: "string", default: "4" },
  },
});
const runs = Number(values.runs);
const dispatches = Number(values.dispatches);
assert(runs > 0 && dispatches > 0, "--runs and --dispatches must be positive numbers");
let slowdown = Number(values.slowdown);
assert(slowdown >= 1, "--slowdown must be 1 or more");
if (slowdown > 1 && process.platform === "win32") {
  console.log("Skipping the slowed runs: Windows has no signals to pause a process with.");
  slowdown = 1;
}

const root = fileURLToPath(new URL("..", import.meta.url));
const built = join(root, "node_modules/.cache/omt-bench");
const MODES = ["main", "worker"];
const TIMEOUT = 60_000 + dispatches * 500 * slowdown;

const chromePath = [
  process.env.CHROME_PATH,
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
].find((path) => path && existsSync(path));
assert(chromePath, "Chrome not found. Set CHROME_PATH to its executable.");

rmSync(built, { recursive: true, force: true });
execFileSync(
  process.execPath,
  [join(root, "node_modules/rollup/dist/bin/rollup"), "-c", "rollup.bench.config.js", "--silent"],
  { cwd: root, stdio: "inherit" }
);

const posts = (count) =>
  JSON.stringify(
    Array.from({ length: count }, (_, id) => ({
      id,
      author: `Author ${id % 500}`,
      title: `Post number ${id}`,
      likes: (id * 7919) % 10_007,
    }))
  );
const responses = new Map();
const workspaces = new Map();

/** One table of the workspace as JSON. Encoded once, because the largest are around 100 MB. */
function workspaceTable(pathname) {
  if (!responses.has(pathname)) {
    const [, , size, name] = pathname.split("/");
    if (!workspaces.has(size)) workspaces.set(size, createWorkspace(Number(size)));
    responses.set(pathname, Buffer.from(JSON.stringify(workspaces.get(size)[name])));
  }
  return responses.get(pathname);
}

const server = createServer((req, res) => {
  const { pathname } = new URL(req.url, "http://localhost");
  const name = basename(pathname);
  if (pathname.startsWith("/workspace/")) {
    res.setHeader("content-type", "application/json");
    res.setHeader("cache-control", "no-store");
    res.end(workspaceTable(pathname));
  } else if (pathname.startsWith("/posts/")) {
    if (!responses.has(name)) responses.set(name, posts(Number(name)));
    res.setHeader("content-type", "application/json");
    res.setHeader("cache-control", "no-store");
    res.end(responses.get(name));
  } else if (MODES.includes(name)) {
    res.setHeader("content-type", "text/html");
    res.end(`<!doctype html><link rel="icon" href="data:,"><main id="root"></main><script src="/${name}.js"></script>`);
  } else if (name.endsWith(".js") && existsSync(join(built, name))) {
    res.setHeader("content-type", "text/javascript");
    res.end(readFileSync(join(built, name)));
  } else {
    res.writeHead(404).end();
  }
});
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const origin = `http://localhost:${server.address().port}`;

const profile = mkdtempSync(join(tmpdir(), "omt-bench-"));
const chrome = spawn(chromePath, [
  "--headless=new",
  "--remote-debugging-port=0",
  `--user-data-dir=${profile}`,
  "--no-first-run",
  "--no-default-browser-check",
  "--disable-extensions",
  "--disable-breakpad",
  "--disable-background-timer-throttling",
  "--disable-backgrounding-occluded-windows",
  "--disable-renderer-backgrounding",
  "about:blank",
], { stdio: ["ignore", "ignore", "pipe"] }); // Chrome's updater can outlive it and hold any other pipe open

const endpoint = await new Promise((resolve, reject) => {
  let log = "";
  chrome.on("error", reject);
  chrome.on("exit", () => reject(new Error(`Chrome exited early:\n${log}`)));
  chrome.stderr.on("data", (chunk) => {
    log += chunk;
    const match = log.match(/listening on ws:\/\/([^/]+)/);
    if (match) resolve(`http://${match[1]}`);
  });
});

/** Connects to a DevTools target and returns a `send` function for it. */
async function connect(url) {
  const socket = new WebSocket(url);
  await new Promise((resolve, reject) => {
    socket.onopen = resolve;
    socket.onerror = () => reject(new Error(`Could not connect to ${url}`));
  });

  let nextId = 0;
  let loaded;
  const load = new Promise((resolve) => (loaded = resolve));
  const waiting = new Map();
  socket.onmessage = ({ data }) => {
    const message = JSON.parse(data);
    if (message.method === "Page.loadEventFired") loaded();
    waiting.get(message.id)?.(message);
    waiting.delete(message.id);
  };
  const send = (method, params = {}, timeout = TIMEOUT) =>
    new Promise((resolve, reject) => {
      const id = ++nextId;
      const timer = setTimeout(
        () => reject(new Error(`${method} timed out: ${params.expression ?? ""}`)),
        timeout
      );
      waiting.set(id, ({ result, error }) => {
        clearTimeout(timer);
        const failure = error?.message ?? result.exceptionDetails?.exception?.description;
        failure ? reject(new Error(failure)) : resolve(result);
      });
      socket.send(JSON.stringify({ id, method, params }));
    });
  return { send, load, close: () => socket.close() };
}

/** Opens a page in its own tab. */
async function openPage(mode) {
  const target = await (
    await fetch(`${endpoint}/json/new?about:blank`, { method: "PUT" })
  ).json();
  const { send, load, close } = await connect(target.webSocketDebuggerUrl);

  await send("Page.enable");
  await send("Performance.enable");
  await send("Page.navigate", { url: `${origin}/${mode}` });
  await load;
  // A tab behind another one gets no animation frames.
  await send("Page.bringToFront");

  return {
    send,
    evaluate: async (expression, timeout) =>
      (
        await send(
          "Runtime.evaluate",
          { expression, awaitPromise: true, returnByValue: true },
          timeout
        )
      ).result.value,
    metric: async (name) =>
      (await send("Performance.getMetrics")).metrics.find((m) => m.name === name).value,
    close: async () => {
      close();
      await fetch(`${endpoint}/json/close/${target.id}`);
    },
  };
}

const quantile = (list, q) => {
  const sorted = [...list].sort((a, b) => a - b);
  return sorted[Math.min(sorted.length - 1, Math.floor(sorted.length * q))];
};
const median = (list) => quantile(list, 0.5);

/** Slows every page, workers included, until the returned function is called. */
async function slowPages(rate) {
  const { processInfo } = await browser.send("SystemInfo.getProcessInfo");
  return slowDown(processInfo.filter((p) => p.type === "renderer").map((p) => p.id), rate);
}

/** Times a fixed loop on both threads and returns how much slower each one really runs. */
async function calibrate(rate) {
  const page = await openPage("main");
  const spin = `() => {
    const start = performance.now();
    for (let i = 0, x = 0; i < 2e7; i++) x = (x * 31 + i) | 0;
    return performance.now() - start;
  }`;
  const time = async () => {
    const times = { main: [], worker: [] };
    for (let i = 0; i < 5; i++) {
      times.main.push(await page.evaluate("spin()"));
      times.worker.push(await page.evaluate("spinInWorker()"));
    }
    return { main: median(times.main), worker: median(times.worker) };
  };
  try {
    await page.evaluate(`
      globalThis.spin = ${spin};
      const source = new Blob(["const spin = " + spin + "; onmessage = () => postMessage(spin())"]);
      const worker = new Worker(URL.createObjectURL(source));
      globalThis.spinInWorker = () => new Promise((resolve) => {
        worker.onmessage = ({ data }) => resolve(data);
        worker.postMessage(null);
      });
      Promise.all([spin(), spinInWorker()])`);
    const full = await time();
    const resume = await slowPages(rate);
    const slow = await time().finally(resume);
    const actual = { main: slow.main / full.main, worker: slow.worker / full.worker };
    const summary = `main thread ${actual.main.toFixed(1)}x, worker ${actual.worker.toFixed(1)}x`;
    for (const mode of MODES) {
      assert(Math.abs(actual[mode] / rate - 1) < 0.2, `Asked for a ${rate}x slowdown but measured ${summary}`);
    }
    return summary;
  } finally {
    await page.close();
  }
}

async function measure(mode, index, name, rate) {
  const page = await openPage(mode);
  let resume = () => {};
  try {
    await page.evaluate(`bench.setup(${index})`);
    if (rate) resume = await slowPages(rate);
    const before = await page.metric("TaskDuration");
    const result = await page.evaluate(`bench.run(${dispatches})`);
    const after = await page.metric("TaskDuration");
    resume();
    await page.send("HeapProfiler.collectGarbage");
    return {
      busy: ((after - before) * 1000) / dispatches,
      blocked: result.blocked / dispatches,
      worstFrame: result.worstFrame,
      latencies: result.latencies,
      renders: result.renders,
      heap: (await page.metric("JSHeapUsedSize")) / 2 ** 20,
      final: result.final,
    };
  } catch (error) {
    resume();
    const where = await page.evaluate("bench.where()", 5_000).catch(() => "page not responding");
    throw new Error(`${name} on the ${mode} page failed ${where}`, { cause: error });
  } finally {
    await page.close();
  }
}

/** Types with real key events into inputs whose value lives in the store. */
async function typeIntoStore(mode, index) {
  const page = await openPage(mode);
  const press = (params) =>
    page.send("Input.dispatchKeyEvent", { type: "keyDown", ...params });
  const char = (text) => press({ text, key: text });
  const read = (id) => page.evaluate(`document.getElementById("${id}").value`);
  const pause = () => new Promise((resolve) => setTimeout(resolve, 50));
  try {
    await page.evaluate(`bench.setup(${index})`);
    await page.evaluate(`document.getElementById("field-8").focus()`);
    await Promise.all([..."the quick brown fox"].map(char));
    await pause();
    await page.evaluate(`document.getElementById("field-9").focus()`);
    for (const letter of "abcd") await char(letter), await pause();
    for (let i = 0; i < 3; i++) {
      await press({ key: "ArrowLeft", code: "ArrowLeft", windowsVirtualKeyCode: 37 });
    }
    for (const letter of "XY") await char(letter), await pause();
    return { burst: await read("field-8"), middle: await read("field-9") };
  } finally {
    await page.close();
  }
}

/**
 * Measures one cell in both modes. Slowing the pages keeps the CPU from clocking down between
 * updates, so slowed runs compare with a rate of 1, which does only that, and not with no rate.
 */
async function compare(cell, index, rate) {
  const name = `${cell.scenario} ${cell.size}${rate ? ` at 1/${rate} speed` : ""}`;
  const samples = { main: [], worker: [] };
  for (let run = 0; run < runs; run++) {
    // Alternate the order so drift in machine load does not favour one mode.
    for (const mode of run % 2 ? [...MODES].reverse() : MODES) {
      samples[mode].push(await measure(mode, index, name, rate));
    }
  }
  const finals = new Set(MODES.flatMap((mode) => samples[mode].map((s) => s.final)));
  assert.equal(finals.size, 1, `${name}: modes ended with different UI state`);

  const summary = {};
  for (const mode of MODES) {
    summary[mode] = {};
    for (const key of ["busy", "blocked", "worstFrame", "renders", "heap"]) {
      summary[mode][key] = median(samples[mode].map((s) => s[key]));
    }
    const latencies = samples[mode].flatMap((s) => s.latencies);
    summary[mode].p50 = median(latencies);
    summary[mode].p95 = quantile(latencies, 0.95);
    summary[mode].busyRuns = samples[mode].map((s) => s.busy);
  }
  console.log(
    `${name}: main thread busy ${summary.main.busy.toFixed(1)} -> ${summary.worker.busy.toFixed(1)} ms, latency ${summary.main.p50.toFixed(1)} -> ${summary.worker.p50.toFixed(1)} ms`
  );
  return { ...cell, ...summary };
}

const results = [];
const slowed = [];
let typed;
let version;
let browser;
let calibration;
try {
  const about = await (await fetch(`${endpoint}/json/version`)).json();
  version = about.Browser;
  browser = await connect(about.webSocketDebuggerUrl);
  const first = await openPage("main");
  const cells = await first.evaluate("bench.cells");
  await first.close();

  const unknown = positionals.filter((name) => !cells.some((c) => c.scenario === name));
  assert(!unknown.length, `Unknown scenario: ${unknown.join(", ")}`);

  if (slowdown > 1) {
    calibration = await calibrate(slowdown);
    console.log(`Slowdown of ${slowdown}x measured as: ${calibration}`);
  }

  for (const [index, cell] of cells.entries()) {
    if (positionals.length && !positionals.includes(cell.scenario)) continue;
    results.push(await compare(cell, index));
    const largest = cells.findLastIndex((c) => c.scenario === cell.scenario) === index;
    if (slowdown > 1 && cell.screen && largest) {
      for (const rate of [1, slowdown]) slowed.push({ ...(await compare(cell, index, rate)), rate });
    }
  }

  const form = cells.findIndex((c) => c.scenario === "form");
  if (!positionals.length || positionals.includes("form")) {
    typed = { main: await typeIntoStore("main", form), worker: await typeIntoStore("worker", form) };
  }
} finally {
  server.close();
  browser?.close();
  chrome.removeAllListeners("exit");
  const exited = new Promise((resolve) => chrome.once("exit", resolve));
  chrome.kill();
  await exited;
  chrome.stderr.destroy(); // Chrome's crash helper can outlive it and hold this pipe open
  rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}

const num = (n) => (n < 10 ? n.toFixed(1) : Math.round(n).toLocaleString("en-US"));
const pair = (row, key) => `${num(row.main[key])} → ${num(row.worker[key])}`;

// Call a winner only when every run of one mode beat every run of the other by at least 10%.
function verdict({ main, worker }) {
  if (Math.max(...worker.busyRuns) * 1.1 < Math.min(...main.busyRuns))
    return `worker, ${num(main.busy / worker.busy)}x less`;
  if (Math.max(...main.busyRuns) * 1.1 < Math.min(...worker.busyRuns))
    return `main, ${num(worker.busy / main.busy)}x less`;
  return "tie";
}

const environment = `${version}, ${cpus()[0].model}, ${new Date().toISOString().slice(0, 10)}. Median of ${runs} runs, ${dispatches} dispatches each`;
const lines = [
  "# Benchmark results",
  "",
  `${environment}; latency percentiles pool every run.`,
  "",
  "Every cell reads **main thread store → worker store**. Lower is better. Regenerate with `npm run bench`.",
];
const sizeColumn = (rows) => [[rows[0].unit, "---:", (r) => r.size.toLocaleString("en-US")]];
const table = (rows, labels = sizeColumn(rows)) => {
  // Renders are only counted for the single costs, which repeat one component.
  const columns = [
    ["main thread busy, ms/dispatch", (r) => pair(r, "busy")],
    ["less main thread work", verdict],
    ["blocked, ms/dispatch", (r) => pair(r, "blocked")],
    ["worst frame, ms", (r) => pair(r, "worstFrame")],
    ["update latency p50, ms", (r) => pair(r, "p50")],
    ["p95, ms", (r) => pair(r, "p95")],
    ...(rows[0].screen ? [] : [["renders/dispatch", (r) => pair(r, "renders")]]),
    ["main heap, MB", (r) => pair(r, "heap")],
  ];
  const line = (cells) => `| ${cells.join(" | ")} |`;
  return [
    line([...labels.map(([title]) => title), ...columns.map(([title]) => title)]),
    line([...labels.map(([, align]) => align), ...columns.map(([, cell]) => (cell === verdict ? ":---" : "---:"))]),
    ...rows.map((r) => line([...labels.map(([, , cell]) => cell(r)), ...columns.map(([, cell]) => cell(r))])),
  ];
};
for (const [heading, screen] of [["Real-world screens", true], ["Single costs", false]]) {
  const group = results.filter((r) => r.screen === screen);
  if (group.length) lines.push("", `## ${heading}`);
  if (group.length && screen) {
    lines.push("", "Main heap leaves out the worker's own heap, which is where the worker store keeps its data.");
  }
  for (const name of new Set(group.map((r) => r.scenario))) {
    const rows = group.filter((r) => r.scenario === name);
    lines.push("", `### ${name}`, "", rows[0].question, "", ...table(rows));
    if (name === "form") {
      const row = (label, key) =>
        `| ${label} | \`${typed.main[key]}\` | \`${typed.worker[key]}\` |`;
      lines.push(
        "",
        "What an input holds after real key presses, when its value lives in the store:",
        "",
        "| typed | main thread store | worker store |",
        "|:---|:---|:---|",
        row("`the quick brown fox`, as fast as possible", "burst"),
        row("`abcd`, then `XY` after the `a`, 50 ms per key", "middle")
      );
    }
  }
}
if (slowed.length) {
  lines.push(
    "",
    "## Slower machine",
    "",
    `Each real-world screen at its largest size, at full speed and with both the page and the worker slowed ${slowdown}x. A fixed loop measured the slowdown as: ${calibration}.`,
    "",
    "Slowing the page also keeps the CPU from clocking down between updates. The full speed rows here do the same, so they are lower than in the tables above.",
    "",
    ...table(slowed, [
      ["screen", ":---", (r) => r.title],
      ["CPU", ":---", (r) => (r.rate === 1 ? "full speed" : `${r.rate}x slower`)],
    ])
  );
}
const markdown = lines.join("\n") + "\n";
console.log("\n" + markdown);
// A filtered run is for exploring, so only a full one replaces the saved results.
if (!positionals.length) {
  writeFileSync(join(root, "bench/RESULTS.md"), markdown);
  writeFileSync(join(root, "bench/results.svg"), renderChart(results.filter((r) => r.screen), `${environment}.`, num));
  if (slowed.length) {
    writeFileSync(
      join(root, "bench/results-slow.svg"),
      renderChart(slowed.filter((r) => r.rate > 1), `${environment}.`, num, ` on a ${slowdown}x slower CPU`)
    );
  }
}
