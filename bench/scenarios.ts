import type { ComponentType } from "react";
import type { Action } from "redux";
import { boardApp } from "./apps/board";
import { seedBoard } from "./apps/board.state";
import { chatApp } from "./apps/chat";
import { seedChat } from "./apps/chat.state";
import { formApp } from "./apps/form";
import { seedForm } from "./apps/form.state";
import { gridApp } from "./apps/grid";
import { seedGrid } from "./apps/grid.state";
import { loadApp } from "./apps/load";
import { seedLoad } from "./apps/load.state";
import { browseApp, pagesApp } from "./apps/pages";
import { seedPages } from "./apps/pages.state";
import { pricesApp } from "./apps/prices";
import { seedPrices } from "./apps/prices.state";
import { searchApp } from "./apps/search";
import { seedSearch } from "./apps/search.state";
import {
  changeStatus,
  filterIssues,
  firstLoad,
  liveSync,
  openIssues,
  switchTeam,
} from "./apps/workspace";
import { clearWorkspace, seedWorkspace } from "./apps/workspace.state";
import {
  benchSelectors,
  ingest,
  makeItems,
  seed,
  touchOne,
  updateAll,
} from "./state";

interface Described {
  scenario: string;
  title: string;
  question: string;
  unit: string;
  size: number;
}

/** A realistic screen, driven and checked through the DOM. */
export interface Screen {
  seed: Action;
  App: ComponentType;
  /** Performs one user or server event. Every tick must change what is on screen. */
  step: (tick: number) => void;
  /** Whether the screen shows this tick. Tick 0 is the first load. */
  done: (tick: number) => boolean;
  /** Start a step on this fixed interval instead of waiting for each update to settle. */
  everyMs?: number;
}

/** One cost in isolation: the same component repeated over a flat list. */
export interface Probe {
  seed: Action;
  subscribers: number;
  selector: keyof typeof benchSelectors;
  params: (slot: number) => number[];
  /** Builds the action for a tick. Runs on the main thread in both modes. */
  action: (tick: number) => Action;
  /** Components that must show the new tick before the update counts as settled. */
  expected: number;
  everyMs?: number;
}

export type Cell = Described & (Screen | Probe);

const scenario = (
  name: string,
  title: string,
  question: string,
  unit: string,
  sizes: number[],
  shape: (size: number) => Screen | Probe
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

// Three years of work by 1,000 people, about two issues each per week.
const WORKSPACE = [300_000];

export const cells: Cell[] = [
  ...scenario(
    "search",
    "Product search",
    "Someone types into a search box. Each keystroke filters and sorts the catalog, then updates 40 result cards and the category counts.",
    "products",
    [5_000, 50_000],
    (products) => ({ seed: seedSearch(products), ...searchApp })
  ),
  ...scenario(
    "grid",
    "Data grid scrolling",
    "A virtualized table scrolls by 15 rows. Each new row mounts and reads its own order, joined to a customer.",
    "orders",
    [10_000, 100_000],
    (orders) => ({ seed: seedGrid(orders), ...gridApp })
  ),
  ...scenario(
    "prices",
    "Live prices",
    "Ten times a second, a tenth of all symbols change price. A 100 row watchlist, the portfolio total, and the top movers update.",
    "symbols",
    [500, 5_000],
    (symbols) => ({
      seed: seedPrices(symbols),
      everyMs: 100,
      ...pricesApp(symbols),
    })
  ),
  ...scenario(
    "chat",
    "Chat",
    "Five messages arrive at once, one in the open channel. The thread, 40 channel unread counts, and the total badge update.",
    "messages",
    [2_000, 20_000],
    (messages) => ({ seed: seedChat(messages), ...chatApp(messages) })
  ),
  ...scenario(
    "board",
    "Task board",
    "A card moves to another column on a board showing 200 cards. Both columns recompute their counts and points.",
    "tasks",
    [400, 4_000],
    (tasks) => ({ seed: seedBoard(tasks), ...boardApp(tasks) })
  ),
  ...scenario(
    "pages",
    "Page switch",
    "Clicking a link goes back and forth between two pages of connected components.",
    "components",
    [100, 1_000],
    (components) => ({ seed: seedPages(components), ...pagesApp(components) })
  ),
  ...scenario(
    "browse",
    "Next page",
    "Clicking Next shows another page of a list. Every row is a connected component whose record was never on screen before.",
    "components",
    [100, 1_000],
    // More pages than a default run visits, so none comes up twice.
    (components) => ({
      seed: seedPages(components * 50),
      ...browseApp(components, 50),
    })
  ),
  ...scenario(
    "load",
    "Loading data",
    "Clicking Refresh runs a thunk that fetches a JSON response and stores all of it. The screen shows the count and the top 20.",
    "posts",
    [5_000, 50_000],
    (posts) => ({ seed: seedLoad(posts), ...loadApp })
  ),
  ...scenario(
    "form",
    "Form typing",
    "Every keystroke goes through the store, which validates the whole form.",
    "fields",
    [10, 100],
    (fields) => ({ seed: seedForm(fields), ...formApp(fields) })
  ),
  ...scenario(
    "workspace-load",
    "Workspace first load",
    "An issue tracker downloads a whole workspace into an empty store: 1,000 people, 300,000 issues, and 600,000 comments, about 170 MB of JSON.",
    "issues",
    WORKSPACE,
    (issues) => ({ seed: clearWorkspace(0), ...firstLoad(issues) })
  ),
  ...scenario(
    "workspace-sync",
    "Workspace live sync",
    "Four times a second, teammates change eight issues and add three comments, one on the open issue. The list, team counts, and cycle progress update.",
    "issues",
    WORKSPACE,
    (issues) => ({
      seed: seedWorkspace(issues),
      everyMs: 250,
      ...liveSync(issues),
    })
  ),
  ...scenario(
    "workspace-filter",
    "Workspace filter",
    "Someone types into a filter that searches the titles of every issue in the workspace.",
    "issues",
    WORKSPACE,
    (issues) => ({ seed: seedWorkspace(issues), ...filterIssues })
  ),
  ...scenario(
    "workspace-team",
    "Workspace switch team",
    "Clicking another team shows its issues, status counts, and cycle progress.",
    "issues",
    WORKSPACE,
    (issues) => ({ seed: seedWorkspace(issues), ...switchTeam })
  ),
  ...scenario(
    "workspace-issue",
    "Workspace open issue",
    "Clicking an issue shows its details, sub-issues, blocker, and comments.",
    "issues",
    WORKSPACE,
    (issues) => ({ seed: seedWorkspace(issues), ...openIssues })
  ),
  ...scenario(
    "workspace-status",
    "Workspace change status",
    "Clicking a status moves the open issue to another group and updates the counts and cycle progress.",
    "issues",
    WORKSPACE,
    (issues) => ({ seed: seedWorkspace(issues), ...changeStatus })
  ),
  ...scenario(
    "derive",
    "Dashboard selector",
    "One item changes and a dashboard selector filters, groups, and sorts the whole store.",
    "items",
    [1_000, 10_000, 50_000, 200_000],
    (items) => ({
      seed: seed(items),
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
      seed: seed(items),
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
      seed: seed(items),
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
        seed: seed(items),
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
      seed: seed(10_000),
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
      seed: seed(10_000),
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
      seed: seed(10_000),
      subscribers,
      expected: subscribers,
      selector: "version",
      params: none,
      action: (tick) => touchOne({ tick, id: 0 }),
    })
  ),
];
