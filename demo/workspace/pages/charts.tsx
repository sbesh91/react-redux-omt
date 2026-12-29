import React, { KeyboardEvent, PointerEvent, ReactNode, useLayoutEffect, useRef, useState } from "react";

const number = new Intl.NumberFormat();

function useWidth() {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(600);
  useLayoutEffect(() => {
    const observer = new ResizeObserver(([entry]) => setWidth(Math.max(240, entry!.contentRect.width)));
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, []);
  return [ref, width] as const;
}

/** Round steps of 1, 2, or 5 up to the first one at or above `max`. */
export function ticksFor(max: number) {
  const rough = Math.max(1, max / 4);
  const power = 10 ** Math.floor(Math.log10(rough));
  const step = [1, 2, 5, 10].map((n) => n * power).find((n) => n >= rough)!;
  return Array.from({ length: Math.ceil(Math.max(1, max) / step) + 1 }, (_, i) => i * step);
}

const Table = (props: { head: string[]; rows: (string | number)[][] }) => (
  <details className="pages-data">
    <summary>Show as table</summary>
    <table>
      <thead>
        <tr>
          {props.head.map((name) => (
            <th key={name} scope="col">
              {name}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {props.rows.map(([name, ...cells], i) => (
          <tr key={i}>
            <th scope="row">{name}</th>
            {cells.map((cell, j) => (
              <td key={j}>{typeof cell === "number" ? number.format(cell) : cell}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </details>
);

export interface Series {
  name: string;
  /** One per label from the first on. Can stop early, as for days still to come. */
  values: number[];
}

const HEIGHT = 200;
const TOP = 12;
const BOTTOM = 24;
const LEFT = 44;
const RIGHT = 48;

export function LineChart(props: { title: string; labels: string[]; series: [Series, Series] }) {
  const { title, labels, series } = props;
  const [ref, width] = useWidth();
  const [active, setActive] = useState<number | null>(null);

  const known = Math.max(...series.map((s) => s.values.length));
  const ticks = ticksFor(Math.max(0, ...series.flatMap((s) => s.values)));
  const top = ticks[ticks.length - 1]!;
  const x = (i: number) => LEFT + (i / Math.max(1, labels.length - 1)) * (width - LEFT - RIGHT);
  const y = (value: number) => HEIGHT - BOTTOM - (value / top) * (HEIGHT - TOP - BOTTOM);
  const every = Math.ceil(labels.length / Math.max(1, Math.floor((width - LEFT - RIGHT) / 70)));
  const at = active === null || !known ? null : Math.min(active, known - 1);
  const ends = series.map((s) => y(s.values[s.values.length - 1] ?? 0));
  const roomForEnds = Math.abs(ends[0]! - ends[1]!) >= 14;

  const onPointerMove = (e: PointerEvent<SVGSVGElement>) => {
    const left = e.clientX - e.currentTarget.getBoundingClientRect().left;
    const step = (width - LEFT - RIGHT) / Math.max(1, labels.length - 1);
    setActive(Math.max(0, Math.min(known - 1, Math.round((left - LEFT) / step))));
  };
  const onKeyDown = (e: KeyboardEvent) => {
    const from = at ?? known - 1;
    const next = { ArrowLeft: from - 1, ArrowRight: from + 1, Home: 0, End: known - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setActive(Math.max(0, Math.min(known - 1, next)));
  };

  return (
    <figure className="pages-chart">
      <figcaption>
        <h2>{title}</h2>
        <span className="pages-legend">
          {series.map((s, i) => (
            <span key={s.name}>
              <i className={`pages-line-key pages-series-${i}`} /> {s.name}
            </span>
          ))}
        </span>
      </figcaption>
      <div
        ref={ref}
        className="pages-plot"
        role="group"
        tabIndex={0}
        aria-label={`${title}, line chart. Use the arrow keys to read values, or the table below.`}
        onFocus={() => setActive((now) => now ?? known - 1)}
        onBlur={() => setActive(null)}
        onKeyDown={onKeyDown}
      >
        <svg
          width={width}
          height={HEIGHT}
          aria-hidden="true"
          onPointerMove={onPointerMove}
          onPointerLeave={() => setActive(null)}
        >
          {ticks.map((tick) => (
            <g key={tick}>
              <line className="pages-grid" x1={LEFT} x2={width - RIGHT} y1={y(tick)} y2={y(tick)} />
              <text x={LEFT - 8} y={y(tick) + 4} textAnchor="end">
                {number.format(tick)}
              </text>
            </g>
          ))}
          {labels.map((label, i) =>
            i % every ? null : (
              <text key={i} x={x(i)} y={HEIGHT - 6} textAnchor="middle">
                {label}
              </text>
            )
          )}
          {at !== null && (
            <line className="pages-crosshair" x1={x(at)} x2={x(at)} y1={TOP} y2={HEIGHT - BOTTOM} />
          )}
          {series.map(({ name, values }, i) => {
            const last = values.length - 1;
            const dot = at ?? last;
            if (last < 0) return null;
            return (
              <g key={name} className={`pages-series-${i}`}>
                <polyline points={values.map((value, j) => `${x(j)},${y(value)}`).join(" ")} />
                {values[dot] !== undefined && <circle cx={x(dot)} cy={y(values[dot]!)} r="4" />}
                {roomForEnds && (
                  <text x={x(last) + 9} y={ends[i]! + 4}>
                    {number.format(values[last]!)}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
        {at !== null && (
          <div
            className="pages-tooltip"
            role="status"
            style={x(at) < width / 2 ? { left: x(at) + 12 } : { right: width - x(at) + 12 }}
          >
            <span>{labels[at]}</span>
            {series.map((s, i) => (
              <span key={s.name}>
                <i className={`pages-line-key pages-series-${i}`} aria-hidden="true" />{" "}
                <b>{number.format(s.values[at] ?? 0)}</b> {s.name.toLowerCase()}
              </span>
            ))}
          </div>
        )}
      </div>
      <Table
        head={["Date", ...series.map((s) => s.name)]}
        rows={labels.slice(0, known).map((label, i) => [label, ...series.map((s) => s.values[i] ?? 0)])}
      />
    </figure>
  );
}

const ROW = 28;
const BAR = 14;
const NAMES = 132;

export function BarChart(props: {
  title: string;
  rows: { key: string; name: string; count: number }[];
  empty: string;
  /** What shares are part of, when the rows are not all there is. */
  total?: number;
}) {
  const { title, rows, empty } = props;
  const [ref, width] = useWidth();
  const [active, setActive] = useState<string | null>(null);
  const max = Math.max(1, ...rows.map((row) => row.count));
  const total = props.total ?? rows.reduce((sum, row) => sum + row.count, 0);
  const room = width - NAMES - 60;
  const share = (count: number) => `${total ? Math.round((count / total) * 100) : 0}%`;

  return (
    <figure className="pages-chart">
      <figcaption>
        <h2>{title}</h2>
      </figcaption>
      <div ref={ref} className="pages-plot">
        {!rows.length && <p className="pages-note">{empty}</p>}
        <svg width={width} height={rows.length * ROW + 4} role="list" aria-label={`${title}, bar chart`}>
          <line className="pages-grid" x1={NAMES} x2={NAMES} y1={0} y2={rows.length * ROW} />
          {rows.map(({ key, name, count }, i) => {
            const length = (count / max) * room;
            const end = Math.min(4, length);
            return (
              <g
                key={key}
                role="listitem"
                tabIndex={0}
                aria-label={`${name}: ${number.format(count)}, ${share(count)}`}
                className="pages-bar"
                transform={`translate(0 ${i * ROW})`}
                onPointerEnter={() => setActive(key)}
                onPointerLeave={() => setActive(null)}
                onFocus={() => setActive(key)}
                onBlur={() => setActive(null)}
              >
                <rect className="pages-hit" width={width} height={ROW} rx="4" />
                <text x={NAMES - 10} y={ROW / 2 + 4} textAnchor="end">
                  {name.length > 18 ? `${name.slice(0, 17)}…` : name}
                </text>
                <path
                  d={`M${NAMES} ${(ROW - BAR) / 2}h${length - end}q${end} 0 ${end} ${end}v${BAR - 2 * end}q0 ${end} ${-end} ${end}h${end - length}z`}
                />
                <text className="pages-value" x={NAMES + length + 8} y={ROW / 2 + 4}>
                  {number.format(count)}
                  {active === key && <tspan className="pages-share"> {share(count)}</tspan>}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      {rows.length > 0 && (
        <Table
          head={["Name", "Issues", "Share"]}
          rows={rows.map((row) => [row.name, row.count, share(row.count)])}
        />
      )}
    </figure>
  );
}

export const Stat = ({ label, children }: { label: string; children: ReactNode }) => (
  <div className="pages-stat">
    <dt>{label}</dt>
    <dd>{children}</dd>
  </div>
);
