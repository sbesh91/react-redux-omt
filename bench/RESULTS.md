# Benchmark results

Chrome/159.0.8154.113, Apple M4 Max, 2026-12-29. Median of 3 runs, 20 dispatches each; latency percentiles pool every run.

Every cell reads **main thread store → worker store**. Lower is better. Regenerate with `npm run bench`.

## Real-world screens

Main heap leaves out the worker's own heap, which is where the worker store keeps its data.

### search

Someone types into a search box. Each keystroke filters and sorts the catalog, then updates 40 result cards and the category counts.

| products | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 5,000 | 2.0 → 1.2 | worker, 1.7x less | 0.0 → 0.0 | 17 → 17 | 0.8 → 0.6 | 2.3 → 1.1 | 2.5 → 1.8 |
| 50,000 | 6.4 → 1.1 | worker, 5.7x less | 0.0 → 0.0 | 17 → 17 | 3.6 → 2.8 | 8.8 → 7.7 | 7.7 → 1.8 |

### grid

A virtualized table scrolls by 15 rows. Each new row mounts and reads its own order, joined to a customer.

| orders | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 10,000 | 4.8 → 4.9 | tie | 0.0 → 0.0 | 17 → 17 | 19 → 19 | 20 → 20 | 2.8 → 2.1 |
| 100,000 | 5.6 → 5.8 | tie | 0.0 → 0.0 | 17 → 17 | 19 → 19 | 20 → 20 | 6.4 → 2.1 |

### prices

Ten times a second, a tenth of all symbols change price. A 100 row watchlist, the portfolio total, and the top movers update.

| symbols | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 500 | 7.9 → 4.3 | worker, 1.8x less | 0.0 → 0.0 | 17 → 17 | 3.8 → 3.9 | 5.4 → 5.6 | 2.3 → 2.0 |
| 5,000 | 14 → 2.8 | worker, 5.1x less | 0.0 → 0.0 | 17 → 17 | 13 → 12 | 17 → 16 | 3.8 → 2.0 |

### chat

Five messages arrive at once, one in the open channel. The thread, 40 channel unread counts, and the total badge update.

| messages | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 2,000 | 5.0 → 3.3 | worker, 1.5x less | 0.0 → 0.0 | 17 → 17 | 2.9 → 3.7 | 3.8 → 4.6 | 2.7 → 1.9 |
| 20,000 | 9.3 → 1.6 | worker, 6.0x less | 0.0 → 0.0 | 17 → 17 | 7.8 → 8.4 | 8.9 → 9.2 | 8.8 → 1.9 |

### board

A card moves to another column on a board showing 200 cards. Both columns recompute their counts and points.

| tasks | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 400 | 4.2 → 3.3 | tie | 0.0 → 0.0 | 17 → 17 | 1.3 → 1.2 | 2.0 → 1.8 | 2.3 → 2.2 |
| 4,000 | 5.7 → 3.4 | worker, 1.7x less | 0.0 → 0.0 | 17 → 17 | 3.0 → 3.2 | 4.4 → 4.4 | 2.8 → 2.2 |

### pages

Clicking a link goes back and forth between two pages of connected components.

| components | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 100 | 7.0 → 7.8 | tie | 0.0 → 0.0 | 17 → 17 | 2.1 → 2.6 | 3.3 → 3.2 | 2.1 → 2.1 |
| 1,000 | 18 → 18 | tie | 0.0 → 0.0 | 17 → 17 | 5.6 → 5.9 | 7.1 → 7.7 | 4.6 → 4.9 |

### browse

Clicking Next shows another page of a list. Every row is a connected component whose record was never on screen before.

| components | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 100 | 7.1 → 6.8 | tie | 0.0 → 0.0 | 17 → 17 | 1.9 → 2.6 | 3.3 → 4.4 | 2.8 → 3.4 |
| 1,000 | 19 → 21 | tie | 0.0 → 0.0 | 17 → 17 | 6.5 → 9.4 | 7.6 → 13 | 12 → 18 |

### load

Clicking Refresh runs a thunk that fetches a JSON response and stores all of it. The screen shows the count and the top 20.

| posts | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 5,000 | 7.0 → 0.7 | worker, 10x less | 0.0 → 0.0 | 17 → 17 | 7.9 → 7.6 | 9.4 → 12 | 2.2 → 1.7 |
| 50,000 | 52 → 0.9 | worker, 57x less | 0.0 → 0.0 | 33 → 17 | 53 → 43 | 54 → 45 | 6.1 → 1.6 |

### form

Every keystroke goes through the store, which validates the whole form.

| fields | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 10 | 1.5 → 1.7 | main, 1.2x less | 0.0 → 0.0 | 17 → 17 | 0.4 → 0.7 | 0.7 → 0.9 | 1.7 → 1.6 |
| 100 | 3.7 → 3.7 | tie | 0.0 → 0.0 | 17 → 17 | 0.7 → 0.8 | 0.9 → 1.0 | 2.1 → 2.1 |

What an input holds after real key presses, when its value lives in the store:

| typed | main thread store | worker store |
|:---|:---|:---|
| `the quick brown fox`, as fast as possible | `the quick brown fox` | `x` |
| `abcd`, then `XY` after the `a`, 50 ms per key | `aXYbcd` | `aXbcdY` |

### workspace-load

An issue tracker downloads a whole workspace into an empty store: 1,000 people, 300,000 issues, and 600,000 comments, about 170 MB of JSON.

| issues | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 300,000 | 260 → 6.0 | worker, 43x less | 87 → 0.0 | 167 → 17 | 265 → 252 | 298 → 283 | 158 → 2.1 |

### workspace-sync

Four times a second, teammates change eight issues and add three comments, one on the open issue. The list, team counts, and cycle progress update.

| issues | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 300,000 | 27 → 2.4 | worker, 12x less | 0.0 → 0.0 | 17 → 17 | 26 → 25 | 28 → 28 | 139 → 2.0 |

### workspace-filter

Someone types into a filter that searches the titles of every issue in the workspace.

| issues | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 300,000 | 15 → 1.1 | worker, 14x less | 0.0 → 0.0 | 17 → 17 | 14 → 14 | 16 → 17 | 133 → 2.2 |

### workspace-team

Clicking another team shows its issues, status counts, and cycle progress.

| issues | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 300,000 | 8.2 → 4.3 | worker, 1.9x less | 0.0 → 0.0 | 17 → 17 | 6.4 → 6.0 | 13 → 8.8 | 135 → 2.8 |

### workspace-issue

Clicking an issue shows its details, sub-issues, blocker, and comments.

| issues | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 300,000 | 5.9 → 3.1 | worker, 1.9x less | 0.0 → 0.0 | 17 → 17 | 4.0 → 3.5 | 5.7 → 5.6 | 135 → 2.0 |

### workspace-status

Clicking a status moves the open issue to another group and updates the counts and cycle progress.

| issues | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 300,000 | 20 → 1.6 | worker, 12x less | 0.0 → 0.0 | 17 → 17 | 18 → 20 | 28 → 30 | 140 → 2.2 |

## Single costs

### derive

One item changes and a dashboard selector filters, groups, and sorts the whole store.

| items | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | renders/dispatch | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1,000 | 2.9 → 0.7 | worker, 4.0x less | 0.0 → 0.0 | 17 → 17 | 2.2 → 2.3 | 2.6 → 2.7 | 1.0 → 1.0 | 1.6 → 1.4 |
| 10,000 | 8.5 → 0.3 | worker, 26x less | 0.0 → 0.0 | 17 → 17 | 7.8 → 7.2 | 9.4 → 9.6 | 1.0 → 1.0 | 2.3 → 1.4 |
| 50,000 | 19 → 0.3 | worker, 67x less | 0.0 → 0.0 | 33 → 17 | 19 → 21 | 22 → 22 | 1.0 → 1.0 | 5.7 → 1.4 |
| 200,000 | 76 → 0.4 | worker, 183x less | 25 → 0.0 | 83 → 17 | 74 → 75 | 79 → 79 | 1.0 → 1.0 | 19 → 1.4 |

### reduce

An Immer reducer rewrites every item and the UI reads a tiny summary.

| items | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | renders/dispatch | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1,000 | 7.6 → 0.4 | worker, 18x less | 0.0 → 0.0 | 17 → 17 | 6.9 → 6.5 | 9.0 → 8.0 | 1.0 → 1.0 | 1.7 → 1.4 |
| 10,000 | 23 → 0.3 | worker, 81x less | 0.0 → 0.0 | 17 → 17 | 23 → 23 | 24 → 24 | 1.0 → 1.0 | 2.8 → 1.4 |
| 50,000 | 103 → 0.4 | worker, 236x less | 52 → 0.0 | 100 → 17 | 102 → 100 | 106 → 104 | 1.0 → 1.0 | 8.0 → 1.4 |

### stream

Updates arrive 60 times a second whether or not the last one finished, each re-running the dashboard selector.

| items | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | renders/dispatch | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1,000 | 2.2 → 0.5 | worker, 4.1x less | 0.0 → 0.0 | 17 → 17 | 2.3 → 2.3 | 3.6 → 3.8 | 1.0 → 1.0 | 1.6 → 1.4 |
| 10,000 | 6.0 → 0.2 | worker, 27x less | 0.0 → 0.0 | 17 → 17 | 5.8 → 5.9 | 8.3 → 6.7 | 1.0 → 1.0 | 2.3 → 1.4 |
| 50,000 | 18 → 0.1 | worker, 119x less | 0.0 → 0.0 | 17 → 17 | 54 → 31 | 101 → 36 | 1.0 → 1.0 | 5.7 → 1.4 |

### ingest

The main thread parses a JSON response and dispatches all of it into the store.

| items | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | renders/dispatch | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1,000 | 2.2 → 0.6 | worker, 3.6x less | 0.0 → 0.0 | 17 → 17 | 1.9 → 1.0 | 3.7 → 4.4 | 1.0 → 1.0 | 1.7 → 1.5 |
| 10,000 | 8.4 → 2.6 | worker, 3.2x less | 0.0 → 0.0 | 17 → 17 | 8.2 → 9.2 | 11 → 10 | 1.0 → 1.0 | 3.7 → 2.1 |
| 50,000 | 23 → 8.7 | worker, 2.6x less | 0.0 → 0.0 | 17 → 17 | 22 → 32 | 24 → 34 | 1.0 → 1.0 | 13 → 5.1 |

### payload

A cheap selector returns many rows, so the result itself has to be copied between threads.

| rows returned | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | renders/dispatch | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| 10 | 8.1 → 0.5 | worker, 16x less | 0.0 → 0.0 | 17 → 17 | 7.8 → 7.4 | 9.1 → 9.1 | 1.0 → 1.0 | 2.3 → 1.4 |
| 1,000 | 8.2 → 1.3 | worker, 6.4x less | 0.0 → 0.0 | 17 → 17 | 7.5 → 7.8 | 9.1 → 9.4 | 1.0 → 1.0 | 2.3 → 1.5 |
| 10,000 | 8.9 → 5.6 | worker, 1.6x less | 0.0 → 0.0 | 17 → 17 | 8.1 → 10 | 9.1 → 11 | 1.0 → 1.0 | 2.5 → 2.2 |

### fanout-one

Many components each select their own row with a cheap selector and one row changes.

| subscribers | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | renders/dispatch | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| 10 | 8.3 → 0.5 | worker, 18x less | 0.0 → 0.0 | 17 → 17 | 7.7 → 7.1 | 8.9 → 9.4 | 1.0 → 1.0 | 2.7 → 1.4 |
| 100 | 8.1 → 0.5 | worker, 16x less | 0.0 → 0.0 | 17 → 17 | 7.5 → 7.1 | 9.2 → 8.8 | 1.0 → 1.0 | 3.5 → 1.6 |
| 500 | 8.2 → 0.6 | worker, 14x less | 0.0 → 0.0 | 17 → 17 | 7.7 → 7.2 | 8.9 → 9.1 | 1.0 → 1.0 | 4.2 → 2.5 |
| 2,000 | 7.8 → 0.9 | worker, 9.0x less | 0.0 → 0.0 | 17 → 17 | 7.6 → 6.2 | 9.2 → 9.2 | 1.0 → 1.0 | 6.6 → 5.0 |

### fanout-all

Many components select a value that changes on every dispatch.

| subscribers | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | renders/dispatch | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| 10 | 7.0 → 0.8 | worker, 8.7x less | 0.0 → 0.0 | 17 → 17 | 6.9 → 7.0 | 8.5 → 9.0 | 10 → 10 | 2.4 → 1.5 |
| 100 | 7.0 → 1.2 | worker, 6.0x less | 0.0 → 0.0 | 17 → 17 | 6.9 → 6.7 | 8.1 → 7.9 | 100 → 100 | 2.8 → 1.7 |
| 500 | 6.6 → 2.2 | worker, 3.0x less | 0.0 → 0.0 | 17 → 17 | 5.4 → 5.4 | 6.4 → 7.5 | 500 → 500 | 3.9 → 2.5 |
| 2,000 | 8.7 → 4.7 | worker, 1.9x less | 0.0 → 0.0 | 17 → 17 | 5.6 → 5.3 | 6.4 → 6.2 | 2,000 → 2,000 | 8.1 → 5.2 |

## Slower machine

Each real-world screen at its largest size, at full speed and with both the page and the worker slowed 4x. A fixed loop measured the slowdown as: main thread 3.6x, worker 3.7x.

Slowing the page also keeps the CPU from clocking down between updates. The full speed rows here do the same, so they are lower than in the tables above.

| screen | CPU | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | main heap, MB |
| :--- | :--- | ---: | :--- | ---: | ---: | ---: | ---: | ---: |
| Product search | full speed | 3.4 → 1.1 | worker, 3.2x less | 0.0 → 0.0 | 17 → 17 | 2.7 → 2.6 | 5.0 → 5.1 | 7.7 → 1.8 |
| Product search | 4x slower | 14 → 3.7 | worker, 3.8x less | 0.0 → 0.0 | 17 → 17 | 11 → 11 | 20 → 21 | 7.7 → 1.8 |
| Data grid scrolling | full speed | 0.9 → 1.0 | tie | 0.0 → 0.0 | 17 → 17 | 17 → 17 | 18 → 18 | 6.4 → 2.1 |
| Data grid scrolling | 4x slower | 4.2 → 4.2 | tie | 0.0 → 0.0 | 17 → 17 | 19 → 19 | 20 → 20 | 6.4 → 2.1 |
| Live prices | full speed | 6.6 → 1.7 | worker, 3.9x less | 0.0 → 0.0 | 17 → 17 | 5.5 → 6.1 | 7.3 → 6.6 | 3.8 → 2.0 |
| Live prices | 4x slower | 25 → 6.5 | worker, 3.8x less | 0.0 → 0.0 | 17 → 17 | 22 → 23 | 24 → 26 | 3.8 → 2.0 |
| Chat | full speed | 6.9 → 1.1 | worker, 6.0x less | 0.0 → 0.0 | 17 → 17 | 6.0 → 6.2 | 6.6 → 7.4 | 8.8 → 1.9 |
| Chat | 4x slower | 28 → 4.1 | worker, 6.8x less | 0.0 → 0.0 | 33 → 17 | 25 → 25 | 27 → 28 | 8.8 → 1.9 |
| Task board | full speed | 1.3 → 0.7 | worker, 2.0x less | 0.0 → 0.0 | 17 → 17 | 0.8 → 0.8 | 1.1 → 1.2 | 2.8 → 2.2 |
| Task board | 4x slower | 5.3 → 2.6 | worker, 2.1x less | 0.0 → 0.0 | 17 → 17 | 3.3 → 3.3 | 4.4 → 5.1 | 2.8 → 2.2 |
| Page switch | full speed | 14 → 14 | tie | 0.0 → 0.0 | 17 → 17 | 4.4 → 4.7 | 5.5 → 5.2 | 4.6 → 4.9 |
| Page switch | 4x slower | 59 → 61 | tie | 0.6 → 0.6 | 67 → 50 | 19 → 21 | 22 → 26 | 4.6 → 4.9 |
| Next page | full speed | 16 → 18 | main, 1.1x less | 0.0 → 0.0 | 17 → 17 | 5.1 → 7.8 | 5.8 → 11 | 12 → 18 |
| Next page | 4x slower | 70 → 84 | main, 1.2x less | 0.8 → 0.0 | 67 → 50 | 24 → 47 | 28 → 55 | 12 → 18 |
| Loading data | full speed | 52 → 0.9 | worker, 58x less | 0.0 → 0.0 | 33 → 17 | 53 → 43 | 54 → 44 | 6.1 → 1.6 |
| Loading data | 4x slower | 201 → 5.0 | worker, 40x less | 141 → 0.0 | 183 → 17 | 200 → 167 | 208 → 170 | 6.1 → 1.6 |
| Form typing | full speed | 1.5 → 1.4 | tie | 0.0 → 0.0 | 17 → 17 | 0.3 → 0.4 | 0.5 → 1.0 | 2.1 → 2.1 |
| Form typing | 4x slower | 5.7 → 5.2 | tie | 0.0 → 0.0 | 17 → 17 | 1.5 → 1.6 | 1.7 → 2.3 | 2.1 → 2.1 |
| Workspace first load | full speed | 249 → 5.9 | worker, 42x less | 76 → 0.0 | 133 → 17 | 247 → 245 | 278 → 270 | 158 → 2.1 |
| Workspace first load | 4x slower | 933 → 33 | worker, 28x less | 568 → 0.0 | 450 → 17 | 916 → 888 | 990 → 963 | 158 → 2.1 |
| Workspace live sync | full speed | 16 → 1.8 | worker, 8.7x less | 0.0 → 0.0 | 17 → 17 | 17 → 18 | 20 → 20 | 139 → 2.0 |
| Workspace live sync | 4x slower | 63 → 4.1 | worker, 15x less | 8.6 → 0.0 | 67 → 17 | 59 → 60 | 81 → 69 | 139 → 2.0 |
| Workspace filter | full speed | 13 → 0.9 | worker, 13x less | 0.0 → 0.0 | 17 → 17 | 12 → 12 | 15 → 15 | 133 → 2.2 |
| Workspace filter | 4x slower | 52 → 4.4 | worker, 12x less | 1.7 → 0.0 | 67 → 17 | 48 → 48 | 62 → 62 | 133 → 2.2 |
| Workspace switch team | full speed | 4.3 → 2.2 | worker, 2.0x less | 0.0 → 0.0 | 17 → 17 | 3.6 → 3.5 | 4.9 → 5.3 | 135 → 2.8 |
| Workspace switch team | 4x slower | 17 → 8.9 | worker, 2.0x less | 0.0 → 0.0 | 33 → 17 | 14 → 14 | 19 → 21 | 135 → 2.8 |
| Workspace open issue | full speed | 1.4 → 0.6 | tie | 0.0 → 0.0 | 17 → 17 | 0.8 → 0.5 | 1.0 → 1.0 | 135 → 2.0 |
| Workspace open issue | 4x slower | 4.2 → 2.2 | worker, 1.9x less | 0.0 → 0.0 | 17 → 17 | 2.0 → 1.9 | 4.1 → 4.0 | 135 → 2.0 |
| Workspace change status | full speed | 11 → 0.9 | worker, 12x less | 0.0 → 0.0 | 17 → 17 | 11 → 10 | 19 → 15 | 140 → 2.2 |
| Workspace change status | 4x slower | 52 → 4.1 | worker, 12x less | 1.1 → 0.0 | 67 → 17 | 48 → 49 | 65 → 65 | 140 → 2.2 |
