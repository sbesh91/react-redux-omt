import React, { KeyboardEvent, PointerEvent, useEffect, useRef, useState } from "react";
import { buckets, refreshHz, switches } from "./collector";
import { formatMs, MODE_NAMES } from "./format";
import { Bucket, BUCKET_MS, tickStep, WINDOW_MS } from "./metrics";

export type Series = "frame" | "fps";

const HEIGHT = 154;
const PLOT = { left: 34, right: 8, top: 24, bottom: 20 };
const COLORS = ["--panel", "--border", "--text", "--muted", "--main-store", "--worker-store"];

const timeOf = (bucket: Bucket) => (bucket.index + 0.5) * BUCKET_MS;
const valueOf = (bucket: Bucket, series: Series) =>
  series === "frame" ? bucket.worst : (bucket.frames * 1000) / bucket.covered;

function describe(bucket: Bucket) {
  const dropped = bucket.dropped ? `, ${bucket.dropped} dropped` : "";
  return `${MODE_NAMES[bucket.mode]}${dropped}`;
}
const valueText = (bucket: Bucket, series: Series) =>
  series === "frame"
    ? `${formatMs(bucket.worst)} frame`
    : `${Math.round(valueOf(bucket, "fps"))} FPS`;

/** Worst frame time, or FPS, of each 100 ms over the last 30 seconds. */
export function Chart({ series }: { series: Series }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const readoutRef = useRef<HTMLDivElement>(null);
  /** The pointer stays in place while the data moves, and the keyboard stays on one bucket. */
  const hover = useRef<{ x: number } | { index: number } | null>(null);
  const redraw = useRef<() => void>(() => {});
  const [spoken, setSpoken] = useState("");

  useEffect(() => {
    const canvas = canvasRef.current!;
    const readout = readoutRef.current!;
    const context = canvas.getContext("2d")!;
    let width = 0;
    let colors: Record<string, string> = {};
    let font = "";

    // Reading styles can force a layout, so only do it when the theme changes.
    const readTheme = () => {
      const style = getComputedStyle(canvas);
      colors = Object.fromEntries(
        COLORS.map((name) => [name, style.getPropertyValue(name).trim()])
      );
      font = `11px ${style.fontFamily}`;
    };

    const draw = () => {
      if (!width || document.hidden) return;
      const ratio = window.devicePixelRatio || 1;
      const pixels = [Math.round(width * ratio), Math.round(HEIGHT * ratio)] as const;
      if (canvas.width !== pixels[0] || canvas.height !== pixels[1]) {
        [canvas.width, canvas.height] = pixels;
      }
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      context.clearRect(0, 0, width, HEIGHT);
      context.font = font;
      context.textBaseline = "middle";

      const now = performance.now();
      const right = width - PLOT.right;
      const bottom = HEIGHT - PLOT.bottom;
      const shown = buckets.filter((bucket) => timeOf(bucket) >= now - WINDOW_MS);
      const budget = refreshHz && 1000 / refreshHz;

      let top: number;
      let ticks: number[];
      if (series === "fps") {
        const highest = refreshHz ?? Math.max(30, ...shown.map((b) => valueOf(b, "fps")));
        top = highest * 1.1;
        ticks = [0, Math.round(highest / 2), Math.round(highest)];
      } else {
        const highest = Math.max(20, (budget ?? 0) * 2, ...shown.map((b) => b.worst));
        const step = tickStep(highest, 3);
        top = Math.ceil(highest / step) * step;
        ticks = [];
        for (let tick = 0; tick <= top; tick += step) ticks.push(tick);
      }
      const x = (at: number) => right - ((now - at) / WINDOW_MS) * (right - PLOT.left);
      const y = (value: number) =>
        bottom - (Math.min(value, top) / top) * (bottom - PLOT.top);

      const line = (x1: number, y1: number, x2: number, y2: number) => {
        context.beginPath();
        context.moveTo(x1, y1);
        context.lineTo(x2, y2);
        context.stroke();
      };

      context.lineWidth = 1;
      context.strokeStyle = colors["--border"]!;
      context.fillStyle = colors["--muted"]!;
      context.textAlign = "right";
      for (const tick of ticks) {
        const at = Math.round(y(tick)) + 0.5;
        line(PLOT.left, at, right, at);
        context.fillText(tick.toLocaleString("en-US"), PLOT.left - 6, at);
      }
      for (const [seconds, align] of [[30, "left"], [20, "center"], [10, "center"], [0, "right"]] as const) {
        context.textAlign = align;
        context.fillText(seconds ? `-${seconds} s` : "now", x(now - seconds * 1000), HEIGHT - 8);
      }

      const reference = series === "frame" ? budget : refreshHz;
      if (reference) {
        context.strokeStyle = colors["--muted"]!;
        context.lineWidth = 1.5;
        context.setLineDash([6, 4]);
        line(PLOT.left, y(reference), right, y(reference));
        context.setLineDash([]);
      }

      context.lineWidth = 1;
      switches.forEach(({ at, mode }, i) => {
        const left = x(at);
        if (left < PLOT.left) return;
        context.strokeStyle = context.fillStyle = colors[`--${mode}-store`]!;
        line(left, 6, left, bottom);
        const name = mode === "main" ? "Main" : "Worker";
        const next = switches[i + 1] ? x(switches[i + 1]!.at) : right;
        if (left + 12 + context.measureText(name).width > next) return;
        context.beginPath();
        context.arc(left, 7, 4, 0, 2 * Math.PI);
        context.fill();
        context.fillStyle = colors["--text"]!;
        context.textAlign = "left";
        context.fillText(name, left + 8, 8);
      });

      context.lineWidth = 2;
      context.lineJoin = context.lineCap = "round";
      shown.forEach((bucket, i) => {
        const before = shown[i - 1];
        const joined = before && before.index === bucket.index - 1;
        const [left, height] = [x(timeOf(bucket)), y(valueOf(bucket, series))];
        if (!joined || before.mode !== bucket.mode) {
          if (i) context.stroke();
          context.beginPath();
          context.strokeStyle = colors[`--${bucket.mode}-store`]!;
          if (joined) context.moveTo(x(timeOf(before)), y(valueOf(before, series)));
          else context.moveTo(left, height);
        }
        context.lineTo(left, height);
      });
      if (shown.length) context.stroke();

      if (reference) {
        // Drawn last, on a plate, so the line cannot make it unreadable.
        const label =
          series === "frame" ? `Budget ${formatMs(reference)}` : `Display ${reference} Hz`;
        const size = context.measureText(label).width;
        context.globalAlpha = 0.85;
        context.fillStyle = colors["--panel"]!;
        context.fillRect(PLOT.left + 2, y(reference) - 16, size + 6, 13);
        context.globalAlpha = 1;
        context.fillStyle = colors["--muted"]!;
        context.textAlign = "left";
        context.fillText(label, PLOT.left + 5, y(reference) - 9);
      }

      const at = hover.current;
      let picked: Bucket | undefined;
      if (at && "index" in at) picked = shown.find((bucket) => bucket.index === at.index);
      else if (at) {
        const distance = (bucket: Bucket) => Math.abs(x(timeOf(bucket)) - at.x);
        for (const bucket of shown) {
          if (distance(bucket) < 6 && (!picked || distance(bucket) < distance(picked))) {
            picked = bucket;
          }
        }
      }
      readout.hidden = !picked;
      if (!picked) return;
      const [left, height] = [x(timeOf(picked)), y(valueOf(picked, series))];
      context.lineWidth = 1;
      context.strokeStyle = colors["--muted"]!;
      line(left, PLOT.top, left, bottom);
      context.beginPath();
      context.arc(left, height, 5, 0, 2 * Math.PI);
      context.fillStyle = colors[`--${picked.mode}-store`]!;
      context.fill();
      context.lineWidth = 2;
      context.strokeStyle = colors["--panel"]!;
      context.stroke();
      readout.dataset.mode = picked.mode;
      readout.children[0]!.textContent = valueText(picked, series);
      readout.children[1]!.textContent = `${describe(picked)}, ${((now - timeOf(picked)) / 1000).toFixed(1)} s ago`;
      if (left < width / 2) {
        readout.style.left = `${left + 10}px`;
        readout.style.right = "auto";
      } else {
        readout.style.left = "auto";
        readout.style.right = `${width - left + 10}px`;
      }
    };

    redraw.current = draw;
    readTheme();
    const resized = new ResizeObserver(([entry]) => {
      width = entry!.contentRect.width;
      draw();
    });
    resized.observe(canvas);
    const themed = new MutationObserver(() => {
      readTheme();
      draw();
    });
    themed.observe(document.documentElement, { attributeFilter: ["data-theme"] });
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = setInterval(draw, calm ? 1000 : 100);
    return () => {
      clearInterval(timer);
      resized.disconnect();
      themed.disconnect();
    };
  }, [series]);

  const point = (event: PointerEvent<HTMLCanvasElement>) => {
    hover.current = { x: event.clientX - event.currentTarget.getBoundingClientRect().left };
    redraw.current();
  };
  const clear = () => {
    hover.current = null;
    redraw.current();
  };
  const step = (event: KeyboardEvent) => {
    if (event.key === "Escape" && hover.current) {
      event.stopPropagation();
      return clear();
    }
    const by = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!by || !buckets.length) return;
    event.preventDefault();
    const at = hover.current;
    const from = at && "index" in at ? buckets.findIndex((b) => b.index === at.index) : -1;
    const next = from < 0 ? buckets.length - 1 : from + by * (event.shiftKey ? 10 : 1);
    const bucket = buckets[Math.max(0, Math.min(buckets.length - 1, next))]!;
    hover.current = { index: bucket.index };
    setSpoken(`${valueText(bucket, series)}, ${describe(bucket)}`);
    redraw.current();
  };

  return (
    <div className="perf-chart">
      <canvas
        id="perf-chart"
        ref={canvasRef}
        style={{ height: HEIGHT }}
        tabIndex={0}
        role="img"
        aria-label={`Line chart of ${
          series === "frame" ? "the worst frame time in milliseconds" : "frames per second"
        } over the last 30 seconds. Left and right arrow keys read the values.`}
        onPointerMove={point}
        onPointerDown={point}
        onPointerLeave={clear}
        onBlur={clear}
        onKeyDown={step}
      />
      <div ref={readoutRef} className="perf-readout" hidden aria-hidden="true">
        <strong />
        <span />
      </div>
      <span className="perf-hidden" aria-live="polite">
        {spoken}
      </span>
    </div>
  );
}
