import React, { memo, useState } from "react";
import { useSelect } from "./connect";
import { text } from "./dom";

const ROW = 24;
const ROWS = 40;
const STEP = 15;

const Row = memo(({ index }: { index: number }) => {
  const row = useSelect("gridRow", index);
  return (
    <div
      id={`row-${index}`}
      style={{ position: "absolute", top: index * ROW, height: ROW }}
    >
      {row && (
        <>
          <b>#{row.id}</b> <span>{row.customer}</span> <span>{row.status}</span>{" "}
          <span>${row.total}</span>
        </>
      )}
    </div>
  );
});

function Grid() {
  const summary = useSelect("gridSummary");
  const [first, setFirst] = useState(0);
  if (!summary) return <p>Loading</p>;
  const count = Math.min(ROWS, summary.count - first);
  return (
    <>
      <p>
        {summary.count} orders, ${summary.total}
      </p>
      <div
        id="viewport"
        style={{ height: ROW * ROWS, overflow: "auto", position: "relative" }}
        onScroll={(e) => setFirst(Math.floor(e.currentTarget.scrollTop / ROW))}
      >
        <div style={{ height: summary.count * ROW }}>
          {Array.from({ length: count }, (_, i) => (
            <Row key={first + i} index={first + i} />
          ))}
        </div>
      </div>
    </>
  );
}

// Every size holds at least 10,000 rows, so 600 scrolls fit before it wraps to the top.
const firstAt = (tick: number) => (tick % 600) * STEP;

export const gridApp = {
  App: Grid,
  step: (tick: number) => {
    document.getElementById("viewport")!.scrollTop = firstAt(tick) * ROW;
  },
  done: (tick: number) => !!text(`row-${firstAt(tick) + ROWS - 1}`),
};
