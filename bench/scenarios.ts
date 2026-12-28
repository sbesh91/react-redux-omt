import { Action } from "redux";
import { ingest, makeItems, selectors, touchOne, updateAll } from "./state";

export interface Cell {
  scenario: string;
  title: string;
  question: string;
  unit: string;
  size: number;
  items: number;
  subscribers: number;
  selector: keyof typeof selectors;
  params: (slot: number) => number[];
  /** Builds the action for a tick. Runs on the main thread in both modes. */
  action: (tick: number) => Action;
  /** Components that must show the new tick before the update counts as settled. */
  expected: number;
  /** Dispatch on this fixed interval instead of waiting for each update to settle. */
  everyMs?: number;
}

type Shape = Omit<Cell, "scenario" | "title" | "question" | "unit" | "size">;

const scenario = (
  name: string,
  title: string,
  question: string,
  unit: string,
  sizes: number[],
  shape: (size: number) => Shape
): Cell[] =>
  sizes.map((size) => ({
    scenario: name,
    title,
    question,
    unit,
    size,
    ...shape(size),
  }));

const none = () => [];

export const cells: Cell[] = [
  ...scenario(
    "derive",
    "Dashboard selector",
    "One item changes and a dashboard selector filters, groups, and sorts the whole store.",
    "items",
    [1_000, 10_000, 50_000, 200_000],
    (items) => ({
      items,
      subscribers: 1,
      expected: 1,
      selector: "report",
      params: none,
      action: (tick) => touchOne({ tick, id: tick % items }),
    })
  ),
  ...scenario(
    "reduce",
    "Rewrite every item",
    "An Immer reducer rewrites every item and the UI reads a tiny summary.",
    "items",
    [1_000, 10_000, 50_000],
    (items) => ({
      items,
      subscribers: 1,
      expected: 1,
      selector: "summary",
      params: none,
      action: (tick) => updateAll({ tick }),
    })
  ),
  ...scenario(
    "stream",
    "60 updates a second",
    "Updates arrive 60 times a second whether or not the last one finished, each re-running the dashboard selector.",
    "items",
    [1_000, 10_000, 50_000],
    (items) => ({
      items,
      subscribers: 1,
      expected: 1,
      everyMs: 1000 / 60,
      selector: "report",
      params: none,
      action: (tick) => touchOne({ tick, id: tick % items }),
    })
  ),
  ...scenario(
    "ingest",
    "Load a JSON response",
    "The main thread parses a JSON response and dispatches all of it into the store.",
    "items",
    [1_000, 10_000, 50_000],
    (items) => {
      let json: string | undefined;
      return {
        items,
        subscribers: 1,
        expected: 1,
        selector: "summary",
        params: none,
        action: (tick) => {
          json ??= JSON.stringify(makeItems(items, 0));
          return ingest({ tick, items: JSON.parse(json) });
        },
      };
    }
  ),
  ...scenario(
    "payload",
    "Selector returning rows",
    "A cheap selector returns many rows, so the result itself has to be copied between threads.",
    "rows returned",
    [10, 1_000, 10_000],
    (rows) => ({
      items: 10_000,
      subscribers: 1,
      expected: 1,
      selector: "page",
      params: () => [rows],
      action: (tick) => touchOne({ tick, id: tick % rows }),
    })
  ),
  ...scenario(
    "fanout-one",
    "One row changes",
    "Many components each select their own row with a cheap selector and one row changes.",
    "subscribers",
    [10, 100, 500, 2_000],
    (subscribers) => ({
      items: 10_000,
      subscribers,
      expected: 1,
      selector: "row",
      params: (slot) => [slot],
      action: (tick) => touchOne({ tick, id: (tick * 7) % subscribers }),
    })
  ),
  ...scenario(
    "fanout-all",
    "Every component changes",
    "Many components select a value that changes on every dispatch.",
    "subscribers",
    [10, 100, 500, 2_000],
    (subscribers) => ({
      items: 10_000,
      subscribers,
      expected: subscribers,
      selector: "version",
      params: none,
      action: (tick) => touchOne({ tick, id: 0 }),
    })
  ),
];
