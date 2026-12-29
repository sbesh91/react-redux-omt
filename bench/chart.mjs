// Draws the charts in the README, bench/results.svg and bench/results-slow.svg: each real-world screen at its largest size.
const FRAME = 1000 / 60;
const LEFT = 200;
const PLOT = 480;
const TOP = 112;
const ROW = 50;
const BAR = 14;

const escape = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const text = (x, y, content, attrs = "") =>
  `<text x="${x}" y="${y}" ${attrs}>${escape(content)}</text>`;

export function renderChart(results, footer, format, where = "") {
  // Sizes ascend within a scenario, so the last row seen for each is the largest.
  const rows = [...new Map(results.map((r) => [r.scenario, r])).values()];
  const peaks = rows.map((r) => Math.max(r.main.busy, r.worker.busy)).sort((a, b) => b - a);
  // One extreme screen would flatten the others, so its bar is cut off at the edge instead.
  const cut = peaks.length > 1 && peaks[0] > 3 * peaks[1];
  const largest = Math.max(FRAME, cut ? peaks[1] : peaks[0]);
  const step = [1, 2, 5, 10, 20, 25, 50, 100, 200, 500, 1000].find((s) => largest / s <= 6) ?? 5000;
  const max = Math.ceil(largest / step) * step;
  const x = (ms) => LEFT + (ms / max) * PLOT;
  const bottom = TOP + rows.length * ROW;

  const bar = (ms, y, series) => {
    const w = Math.max(x(Math.min(ms, max)) - LEFT, 1);
    const r = Math.min(4, w);
    return (
      `<path class="${series}" d="M${LEFT} ${y}h${w - r}a${r} ${r} 0 0 1 ${r} ${r}v${BAR - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${r - w}z"/>` +
      (ms > max ? `<path class="break" d="M${LEFT + w - 26} ${y + BAR + 2}l8 ${-BAR - 4}"/>` : "") +
      text(LEFT + w + 6, y + 11, `${format(ms)} ms`, 'class="value"')
    );
  };
  const ticks = Array.from({ length: max / step + 1 }, (_, i) => i * step);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 ${bottom + 58}" role="img">
<title>Main thread work per update, react-redux compared with react-redux-omt${escape(where)}</title>
<style>
  svg { --surface: #ffffff; --ink: #191919; --muted: #666666; --grid: #e6e6e6; --main: #f47230; --worker: #257de0; }
  @media (prefers-color-scheme: dark) {
    svg { --surface: #191919; --ink: #efefef; --muted: #9c9c9c; --grid: #333333; --main: #e76624; --worker: #338ced; }
  }
  text { font: 12px system-ui, -apple-system, "Segoe UI", sans-serif; fill: var(--muted); }
  .title { font-size: 16px; font-weight: 600; fill: var(--ink); }
  .label { font-size: 13px; fill: var(--ink); }
  .value { fill: var(--ink); stroke: var(--surface); stroke-width: 4px; paint-order: stroke; }
  .surface { fill: var(--surface); }
  .main { fill: var(--main); }
  .worker { fill: var(--worker); }
  .grid { stroke: var(--grid); }
  .break { stroke: var(--surface); stroke-width: 4; }
  .limit { stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 6 4; }
</style>
<rect class="surface" width="100%" height="100%" rx="6"/>
${text(20, 30, `Main thread work per update${where}`, 'class="title"')}
${text(20, 50, "Milliseconds, lower is better. Each screen at its largest size." + (cut ? " A bar with a gap runs off the scale." : ""))}
<rect class="main" x="20" y="65" width="12" height="12" rx="2"/>${text(38, 75, "react-redux, main thread")}
<rect class="worker" x="196" y="65" width="12" height="12" rx="2"/>${text(214, 75, "react-redux-omt, worker")}
${ticks
  .map(
    (ms) =>
      `<path class="grid" d="M${x(ms)} ${TOP}V${bottom}"/>` +
      text(x(ms), bottom + 18, String(ms), 'text-anchor="middle"')
  )
  .join("\n")}
${rows
  .map((row, i) => {
    const y = TOP + i * ROW + (ROW - 2 * BAR - 2) / 2;
    const size = `${row.size.toLocaleString("en-US")} ${row.unit}`;
    return [
      text(LEFT - 12, y + 12, row.title, 'class="label" text-anchor="end"'),
      text(LEFT - 12, y + 28, size, 'text-anchor="end"'),
    ].join("");
  })
  .join("\n")}
<path class="limit" d="M${x(FRAME)} ${TOP - 6}V${bottom}"/>
${text(x(FRAME) + 6, TOP - 6, "One frame at 60 fps, 16.7 ms")}
${rows
  .map((row, i) => {
    const y = TOP + i * ROW + (ROW - 2 * BAR - 2) / 2;
    return bar(row.main.busy, y, "main") + bar(row.worker.busy, y + BAR + 2, "worker");
  })
  .join("\n")}
${text(20, bottom + 44, footer)}
</svg>
`;
}
