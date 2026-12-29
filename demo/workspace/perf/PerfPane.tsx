import React, { ReactNode, useEffect, useLayoutEffect, useRef, useState } from "react";
import { setMode, setSize, setSyncRate, useRuntime, useSelect } from "../runtime";
import { SIZES } from "../contract";
import { Chart, Series } from "./Chart";
import {
  compare,
  currentFps,
  droppedInWindow,
  page,
  notify,
  readStats,
  refreshHz,
  reset,
  Row,
  setPage,
  Source,
  startCollector,
  useTick,
} from "./collector";
import {
  formatCount,
  formatMb,
  formatMs,
  formatPercent,
  formatSeconds,
  MODE_NAMES,
  show,
} from "./format";
import type { Mode } from "./metrics";
import { cancelTest, run, startTest, StressReader, testProgress } from "./stress";
import "./perf.css";

const MODES: Mode[] = ["main", "worker"];
const COLLAPSED_KEY = "workspace-perf-collapsed";

// Kept outside React because a new store remounts the app, and the pane with it.
let collapsedNow: boolean | null = null;
let seriesNow: Series = "frame";
let sourceNow: Source = "session";
let focused: string | null = null;
let scrolled = 0;

function readCollapsed() {
  if (collapsedNow !== null) return collapsedNow;
  try {
    const saved = localStorage.getItem(COLLAPSED_KEY);
    if (saved) return saved === "true";
  } catch {
    // Storage can be blocked. The pane works without it.
  }
  return window.innerWidth < 1000;
}

/** Tells the collector what the page is doing, and runs the stress test's reads. */
function Background() {
  useTick();
  const { mode, size, switching } = useRuntime();
  const phase = useSelect("status")?.phase;
  useLayoutEffect(() => {
    setPage(mode, size, !switching && phase === "ready");
  }, [mode, size, switching, phase]);
  useLayoutEffect(() => () => setPage(page.mode, page.size, false), []);
  return run?.phase === "running" ? <StressReader /> : null;
}

function Segments<T extends string>(props: {
  name: string;
  label: string;
  options: { value: T; label: string; detail?: string }[];
  value: T;
  onChange(value: T): void;
  disabled?: boolean;
}) {
  const { name, label, options, value, onChange, disabled = false } = props;
  return (
    <div
      className={`perf-segments perf-${name}`}
      role="radiogroup"
      aria-label={label}
      aria-disabled={disabled}
    >
      {options.map((option) => (
        <label key={option.value} data-mode={option.value}>
          {/* Not `disabled`, which would drop the keyboard focus during a switch. */}
          <input
            type="radio"
            id={`perf-${name}-${option.value}`}
            name={`perf-${name}`}
            checked={option.value === value}
            aria-disabled={disabled}
            onChange={() => !disabled && onChange(option.value)}
          />
          <span>
            {option.label}
            {option.detail && <small>{option.detail}</small>}
          </span>
        </label>
      ))}
    </div>
  );
}

function ModeToggle() {
  useTick();
  const { mode, switching } = useRuntime();
  return (
    <section>
      <Segments
        name="mode"
        label="Where the Redux store runs"
        options={[
          { value: "main", label: "Main thread", detail: "react-redux" },
          { value: "worker", label: "Worker", detail: "react-redux-omt" },
        ]}
        value={mode}
        onChange={setMode}
        disabled={switching || run !== null}
      />
      <p className="perf-note" role="status">
        {switching
          ? `Loading the store: ${MODE_NAMES[mode].toLowerCase()}...`
          : `The Redux store runs ${mode === "main" ? "on the main thread" : "in a web worker"}.`}
      </p>
    </section>
  );
}

function Fps() {
  useTick();
  const { mode } = useRuntime();
  const fps = currentFps();
  const share = fps !== null && refreshHz ? Math.min(1, fps / refreshHz) : 0;
  return (
    <section className="perf-fps" data-mode={mode}>
      <strong>{fps === null ? "–" : Math.round(fps)}</strong>
      <div>
        <span>FPS{refreshHz ? ` of ${refreshHz}, the display's rate` : ""}</span>
        <div
          className="perf-meter"
          role="meter"
          aria-label="Frames per second"
          aria-valuemin={0}
          aria-valuemax={refreshHz ?? undefined}
          aria-valuenow={Math.round(fps ?? 0)}
        >
          <div style={{ transform: `scaleX(${share})` }} />
        </div>
        <span>{formatCount(droppedInWindow())} frames dropped in 30 s</span>
      </div>
    </section>
  );
}

function ChartSection() {
  const [series, setSeries] = useState(seriesNow);
  return (
    <section>
      <header>
        <h3>{series === "frame" ? "Worst frame time, ms" : "Frames per second"}</h3>
        <Segments
          name="series"
          label="Chart shows"
          options={[
            { value: "frame", label: "Frame time" },
            { value: "fps", label: "FPS" },
          ]}
          value={series}
          onChange={(value) => setSeries((seriesNow = value))}
        />
      </header>
      <Chart series={series} />
      <p className="perf-legend">
        {MODES.map((mode) => (
          <span key={mode} data-mode={mode}>
            {MODE_NAMES[mode]}
          </span>
        ))}
      </p>
    </section>
  );
}

function Load() {
  useTick();
  const { size, switching, syncRate } = useRuntime();
  const busy = switching || run !== null;
  const test = (modes: Mode[]) => {
    sourceNow = "test";
    void startTest(modes, syncRate);
  };
  return (
    <section>
      <h3>Load</h3>
      <label className="perf-field">
        <span>Live updates</span>
        <input
          id="perf-rate"
          type="range"
          min={0}
          max={60}
          value={syncRate}
          disabled={run !== null}
          aria-valuetext={`${syncRate} per second`}
          onChange={(event) => setSyncRate(Number(event.target.value))}
        />
        <output>{syncRate}/s</output>
      </label>
      <label className="perf-field">
        <span>Workspace</span>
        <select
          id="perf-size"
          value={size}
          aria-disabled={busy}
          onChange={(event) => !busy && setSize(Number(event.target.value))}
        >
          {[...new Set([...SIZES, size])]
            .sort((a, b) => a - b)
            .map((option) => (
              <option key={option} value={option}>
                {formatCount(option)} issues
              </option>
            ))}
        </select>
      </label>
      <p className="perf-note">A new size loads new data. It clears your edits and the results.</p>
      <div className="perf-buttons">
        {run ? (
          <button
            id="perf-test"
            type="button"
            onClick={cancelTest}
          >
            Cancel test
          </button>
        ) : (
          <button
            id="perf-test"
            type="button"
            aria-disabled={busy || !page.ready}
            onClick={() => !busy && page.ready && test([page.mode])}
          >
            Run stress test
          </button>
        )}
        <button
          id="perf-compare"
          type="button"
          className="perf-primary"
          aria-disabled={busy || !page.ready}
          onClick={() => !busy && page.ready && test(MODES)}
        >
          Compare both
        </button>
      </div>
      <p className="perf-note" role="status">
        {!run
          ? "Each test takes about 10 s: 60 live updates a second and a new search or sort four times a second."
          : `${run.phase === "loading" ? "Preparing" : "Testing"}: ${MODE_NAMES[
              run.mode
            ].toLowerCase()}${
              run.modes.length > 1 ? `, ${run.modes.indexOf(run.mode) + 1} of ${run.modes.length}` : ""
            }`}
      </p>
      {run && <progress value={testProgress()} aria-label="Stress test" />}
    </section>
  );
}

const ROWS: { label: string; value(row: Row): string }[] = [
  { label: "Average FPS", value: (row) => show(row.fps, (fps) => fps.toFixed(1)) },
  { label: "Worst frame", value: (row) => show(row.worst, formatMs) },
  { label: "Blocked per minute", value: (row) => show(row.blockedPerMinute, formatMs) },
  { label: "Update latency p95", value: (row) => show(row.updateP95, formatMs) },
  { label: "Updates shown per second", value: (row) => show(row.updatesPerSecond, (n) => n.toFixed(1)) },
  { label: "Load time", value: (row) => show(row.loadMs, formatMs) },
  { label: "Time measured", value: (row) => formatSeconds(row.measuredMs) },
];

function Comparison() {
  useTick();
  const results = MODES.map((mode) => compare(sourceNow, mode));
  return (
    <section>
      <header>
        <h3 id="perf-comparison">Comparison</h3>
        <Segments
          name="source"
          label="Results from"
          options={[
            { value: "session", label: "Session" },
            { value: "test", label: "Stress test" },
          ]}
          value={sourceNow}
          onChange={(value) => {
            sourceNow = value;
            notify();
          }}
        />
      </header>
      <table aria-labelledby="perf-comparison">
        <thead>
          <tr>
            <td />
            {MODES.map((mode) => (
              <th key={mode} scope="col" data-mode={mode}>
                {MODE_NAMES[mode]}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {ROWS.map(({ label, value }) => (
            <tr key={label}>
              <th scope="row">{label}</th>
              {results.map((row, i) => (
                <td key={MODES[i]}>{value(row)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="perf-reset">
        <p className="perf-note">
          {sourceNow === "test"
            ? "The last stress test in each mode."
            : "Everything since the page opened or the last reset."}{" "}
          Leaves out loading, switching, and hidden time.
        </p>
        <button id="perf-reset" type="button" disabled={run !== null} onClick={reset}>
          Reset
        </button>
      </div>
    </section>
  );
}

function Stat({ label, value, children }: { label: string; value: ReactNode; children: ReactNode }) {
  return (
    <div>
      <dt>{label}</dt>
      <dd>{value}</dd>
      <dd className="perf-note">{children}</dd>
    </div>
  );
}

function Stats() {
  useTick();
  const { mode } = useRuntime();
  const s = readStats();
  const work =
    s.reducerRate === null || s.selectorRate === null ? null : s.reducerRate + s.selectorRate;
  return (
    <section>
      <h3>Live statistics</h3>
      <dl>
        <Stat label="Main thread busy, at least" value={show(s.busy, formatPercent)}>
          Share of the last 5 s in tasks over 50 ms, or in the store when it runs here. Browsers do
          not report shorter tasks.
        </Stat>
        <Stat label="Blocked time, 30 s" value={show(s.blocked, formatMs)}>
          The part of each long task past 50 ms, when the page cannot answer you.
        </Stat>
        <Stat
          label="Long tasks, 30 s"
          value={
            s.longTasks ? `${s.longTasks}, longest ${formatMs(s.longestTask!)}` : show(s.longTasks, formatCount)
          }
        >
          Main thread work that ran for 50 ms or more without a pause.
        </Stat>
        <Stat
          label="Interaction latency"
          value={
            s.interactionP75
              ? `p75 ${formatMs(s.interactionP75)}, worst ${formatMs(s.interactionWorst!)}`
              : show(s.interactionP75, formatMs)
          }
        >
          From a click or key to the next paint, in this mode. Leaves out those under 16 ms.
        </Stat>
        <Stat
          label="Update latency, 30 s"
          value={
            s.updateP50 === null
              ? show(null, formatMs)
              : `p50 ${formatMs(s.updateP50)}, p95 ${formatMs(s.updateP95!)}`
          }
        >
          From an update being due to the paint that shows it. Skipped updates count until the next one shows.
        </Stat>
        <Stat
          label="Store work per second"
          value={
            <span className="perf-key" data-mode={mode}>
              {show(work, formatMs)} {mode === "main" ? "on the main thread" : "in the worker"}
            </span>
          }
        >
          Reducers {show(s.reducerRate, formatMs)}, selectors {show(s.selectorRate, formatMs)}.
          {mode === "main" ? " It takes time from rendering." : " It leaves the page free."}
        </Stat>
        <Stat
          label="Slowest store run, 5 s"
          value={s.slowest ? `${s.slowest.name}, ${formatMs(s.slowest.ms)}` : "–"}
        >
          The longest single reducer or selector run.
        </Stat>
        <Stat label="Updates waiting" value={formatCount(s.pending)}>
          Sent to the store, but not on screen yet.
        </Stat>
        <Stat label="Live updates skipped" value={formatCount(s.skipped)}>
          Teammates' updates dropped because the store was behind, in either mode, since the page
          opened.
        </Stat>
        <Stat label="Main thread memory" value={show(s.heap, formatMb)}>
          JavaScript heap of the page only. A worker's memory is not in it.
        </Stat>
        <Stat label="DOM nodes" value={formatCount(s.nodes)}>
          Elements on the page. The two modes render the same ones.
        </Stat>
        <Stat label="Last load" value={show(s.loadMs, formatMs)}>
          From asking for the workspace until it was ready.
        </Stat>
      </dl>
    </section>
  );
}

function Pill({ onOpen }: { onOpen(): void }) {
  useTick();
  const { mode, switching } = useRuntime();
  const fps = currentFps();
  const text = switching ? "Loading" : `${fps === null ? "–" : Math.round(fps)} FPS`;
  return (
    <button
      id="perf-open"
      type="button"
      className="perf-pill"
      data-mode={mode}
      aria-expanded={false}
      aria-label={`Open the performance pane. ${MODE_NAMES[mode]}, ${text}`}
      onClick={onOpen}
    >
      <span>{MODE_NAMES[mode]}</span>
      <strong>{text}</strong>
    </button>
  );
}

export function PerfPane() {
  const [collapsed, setCollapsed] = useState(readCollapsed);
  const ref = useRef<HTMLElement>(null);
  useEffect(startCollector, []);

  // A new store remounts the app, so put the scroll position and the focus back.
  useLayoutEffect(() => {
    ref.current!.scrollTop = scrolled;
    if (focused && document.activeElement === document.body) {
      document.getElementById(focused)?.focus({ preventScroll: true });
    }
  }, []);

  const collapse = (value: boolean) => {
    collapsedNow = value;
    setCollapsed(value);
    focused = value ? "perf-open" : "perf-close";
    try {
      localStorage.setItem(COLLAPSED_KEY, String(value));
    } catch {
      // Storage can be blocked. The pane works without it.
    }
  };
  const toggled = useRef(collapsed);
  useEffect(() => {
    if (toggled.current === collapsed) return;
    toggled.current = collapsed;
    document.getElementById(collapsed ? "perf-open" : "perf-close")?.focus();
  }, [collapsed]);

  return (
    <aside
      ref={ref}
      className="perf-pane"
      data-collapsed={collapsed}
      aria-label="Performance"
      onScroll={(event) => void (scrolled = event.currentTarget.scrollTop)}
      onFocus={(event) => void (focused = event.target.id || null)}
      onBlur={() => void (focused = null)}
      onKeyDown={(event) => {
        // The app's list shortcuts use these keys, but here they belong to the controls.
        if (/^(Arrow|Home|End|Page|Enter| )/.test(event.key)) event.stopPropagation();
      }}
    >
      <Background />
      {collapsed ? (
        <Pill onOpen={() => collapse(false)} />
      ) : (
        <>
          <div className="perf-title">
            <h2>Performance</h2>
            <button
              id="perf-close"
              type="button"
              aria-label="Collapse the performance pane"
              aria-expanded
              onClick={() => collapse(true)}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M6 3.5 10.5 8 6 12.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>
          </div>
          <ModeToggle />
          <Fps />
          <ChartSection />
          <Load />
          <Comparison />
          <Stats />
        </>
      )}
    </aside>
  );
}
