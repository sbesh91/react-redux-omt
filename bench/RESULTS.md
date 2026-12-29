# Benchmark results

Chrome/159.0.8154.113, Apple M4 Max, 2026-12-29. Median of 3 runs, 20 dispatches each; latency percentiles pool every run.

Every cell reads **main thread store → worker store**. Lower is better. Regenerate with `npm run bench`.

## Real-world screens

Main heap leaves out the worker's own heap, which is where the worker store keeps its data.

### search

Someone types into a search box. Each keystroke filters and sorts the catalog, then updates 40 result cards and the category counts.

| products | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 5,000 | 4.0 → 3.1 | tie | 0.0 → 0.0 | 17 → 17 | 1.7 → 1.9 | 3.3 → 4.1 | 2.5 → 1.8 |
| 50,000 | 6.1 → 1.2 | worker, 5.1x less | 0.0 → 0.0 | 17 → 17 | 5.0 → 3.4 | 10 → 8.7 | 7.7 → 1.8 |

### grid

A virtualized table scrolls by 15 rows. Each new row mounts and reads its own order, joined to a customer.

| orders | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 10,000 | 5.5 → 5.7 | tie | 0.0 → 0.0 | 17 → 17 | 19 → 19 | 19 → 21 | 2.8 → 2.1 |
| 100,000 | 4.9 → 3.2 | tie | 0.0 → 0.0 | 17 → 17 | 19 → 18 | 19 → 20 | 6.4 → 2.1 |

### prices

Ten times a second, a tenth of all symbols change price. A 100 row watchlist, the portfolio total, and the top movers update.

| symbols | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 500 | 6.3 → 4.5 | worker, 1.4x less | 0.0 → 0.0 | 17 → 17 | 4.0 → 3.9 | 5.0 → 5.4 | 2.3 → 2.0 |
| 5,000 | 17 → 3.0 | worker, 5.4x less | 0.0 → 0.0 | 17 → 17 | 16 → 16 | 18 → 17 | 3.8 → 2.0 |

### chat

Five messages arrive at once, one in the open channel. The thread, 40 channel unread counts, and the total badge update.

| messages | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 2,000 | 5.0 → 3.5 | worker, 1.4x less | 0.0 → 0.0 | 17 → 17 | 2.9 → 3.5 | 3.8 → 4.4 | 2.7 → 1.9 |
| 20,000 | 9.7 → 1.3 | worker, 7.6x less | 0.0 → 0.0 | 17 → 17 | 8.6 → 9.0 | 9.3 → 10 | 8.8 → 1.9 |

### board

A card moves to another column on a board showing 200 cards. Both columns recompute their counts and points.

| tasks | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 400 | 4.0 → 3.5 | tie | 0.0 → 0.0 | 17 → 17 | 1.2 → 1.3 | 1.9 → 2.2 | 2.3 → 2.2 |
| 4,000 | 5.5 → 3.0 | worker, 1.8x less | 0.0 → 0.0 | 17 → 17 | 2.9 → 2.8 | 4.7 → 4.9 | 2.8 → 2.2 |

### pages

Clicking a link goes back and forth between two pages of connected components.

| components | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 100 | 7.2 → 7.2 | tie | 0.0 → 0.0 | 17 → 17 | 2.0 → 2.3 | 3.1 → 3.4 | 2.1 → 2.1 |
| 1,000 | 17 → 18 | tie | 0.0 → 0.0 | 17 → 17 | 5.4 → 5.8 | 6.8 → 7.7 | 4.7 → 4.9 |

### browse

Clicking Next shows another page of a list. Every row is a connected component whose record was never on screen before.

| components | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 100 | 7.2 → 7.2 | tie | 0.0 → 0.0 | 17 → 17 | 2.2 → 2.5 | 3.9 → 4.9 | 2.8 → 3.4 |
| 1,000 | 19 → 20 | tie | 0.0 → 0.0 | 17 → 17 | 6.2 → 8.7 | 7.1 → 12 | 12 → 18 |

### load

Clicking Refresh runs a thunk that fetches a JSON response and stores all of it. The screen shows the count and the top 20.

| posts | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 5,000 | 8.0 → 0.7 | worker, 11x less | 0.0 → 0.0 | 17 → 17 | 8.6 → 7.7 | 9.6 → 9.2 | 2.2 → 1.7 |
| 50,000 | 50 → 0.8 | worker, 62x less | 0.0 → 0.0 | 33 → 17 | 51 → 44 | 52 → 48 | 6.1 → 1.6 |

### form

Every keystroke goes through the store, which validates the whole form.

| fields | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 10 | 2.2 → 1.4 | tie | 0.0 → 0.0 | 17 → 17 | 0.8 → 0.5 | 1.1 → 1.1 | 1.7 → 1.6 |
| 100 | 3.9 → 3.6 | tie | 0.0 → 0.0 | 17 → 17 | 0.6 → 0.8 | 1.2 → 1.4 | 2.1 → 2.1 |

What an input holds after real key presses, when its value lives in the store:

| typed | main thread store | worker store |
|:---|:---|:---|
| `the quick brown fox`, as fast as possible | `the quick brown fox` | `x` |
| `abcd`, then `XY` after the `a`, 50 ms per key | `aXYbcd` | `aXbcdY` |

### workspace-load

An issue tracker downloads a whole workspace into an empty store: 1,000 people, 300,000 issues, and 600,000 comments, about 170 MB of JSON.

| issues | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 300,000 | 211 → 5.0 | worker, 42x less | 46 → 0.0 | 100 → 17 | 218 → 219 | 239 → 249 | 158 → 2.1 |

### workspace-sync

Four times a second, teammates change eight issues and add three comments, one on the open issue. The list, team counts, and cycle progress update.

| issues | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 300,000 | 43 → 3.3 | worker, 13x less | 0.0 → 0.0 | 33 → 17 | 43 → 44 | 47 → 50 | 139 → 2.0 |

### workspace-filter

Someone types into a filter that searches the titles of every issue in the workspace.

| issues | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 300,000 | 15 → 1.3 | worker, 11x less | 0.0 → 0.0 | 17 → 17 | 14 → 14 | 16 → 17 | 133 → 2.2 |

### workspace-team

Clicking another team shows its issues, status counts, and cycle progress.

| issues | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 300,000 | 8.0 → 4.3 | worker, 1.9x less | 0.0 → 0.0 | 17 → 17 | 6.7 → 6.0 | 9.1 → 9.1 | 135 → 2.8 |

### workspace-issue

Clicking an issue shows its details, sub-issues, blocker, and comments.

| issues | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 300,000 | 5.8 → 3.1 | worker, 1.9x less | 0.0 → 0.0 | 17 → 17 | 3.8 → 4.3 | 5.3 → 5.5 | 135 → 2.0 |

### workspace-status

Clicking a status moves the open issue to another group and updates the counts and cycle progress.

| issues | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 300,000 | 18 → 1.5 | worker, 12x less | 0.0 → 0.0 | 17 → 17 | 16 → 20 | 28 → 35 | 140 → 2.2 |

## Single costs

### derive

One item changes and a dashboard selector filters, groups, and sorts the whole store.

| items | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | renders/dispatch | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1,000 | 2.8 → 0.9 | worker, 3.2x less | 0.0 → 0.0 | 17 → 17 | 2.1 → 2.1 | 2.5 → 3.0 | 1.0 → 1.0 | 1.6 → 1.4 |
| 10,000 | 7.8 → 0.3 | worker, 25x less | 0.0 → 0.0 | 17 → 17 | 7.6 → 6.7 | 9.9 → 9.6 | 1.0 → 1.0 | 2.3 → 1.4 |
| 50,000 | 19 → 0.3 | worker, 65x less | 0.0 → 0.0 | 33 → 17 | 18 → 20 | 21 → 24 | 1.0 → 1.0 | 5.7 → 1.4 |
| 200,000 | 75 → 0.4 | worker, 178x less | 24 → 0.0 | 83 → 17 | 75 → 75 | 81 → 89 | 1.0 → 1.0 | 19 → 1.4 |

### reduce

An Immer reducer rewrites every item and the UI reads a tiny summary.

| items | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | renders/dispatch | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1,000 | 7.1 → 0.4 | worker, 17x less | 0.0 → 0.0 | 17 → 17 | 7.0 → 5.1 | 8.3 → 8.3 | 1.0 → 1.0 | 1.7 → 1.4 |
| 10,000 | 23 → 0.3 | worker, 84x less | 0.0 → 0.0 | 17 → 17 | 23 → 23 | 24 → 24 | 1.0 → 1.0 | 2.8 → 1.4 |
| 50,000 | 103 → 0.4 | worker, 235x less | 52 → 0.0 | 100 → 17 | 102 → 100 | 108 → 101 | 1.0 → 1.0 | 8.0 → 1.4 |

### stream

Updates arrive 60 times a second whether or not the last one finished, each re-running the dashboard selector.

| items | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | renders/dispatch | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1,000 | 2.1 → 0.5 | worker, 4.1x less | 0.0 → 0.0 | 17 → 17 | 2.4 → 2.4 | 3.4 → 4.0 | 1.0 → 1.0 | 1.6 → 1.4 |
| 10,000 | 5.8 → 0.2 | worker, 26x less | 0.0 → 0.0 | 17 → 17 | 6.1 → 5.7 | 7.6 → 7.1 | 1.0 → 1.0 | 2.3 → 1.4 |
| 50,000 | 18 → 0.2 | worker, 113x less | 0.0 → 0.0 | 17 → 17 | 53 → 21 | 101 → 38 | 1.0 → 0.8 | 5.7 → 1.4 |

### ingest

The main thread parses a JSON response and dispatches all of it into the store.

| items | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | renders/dispatch | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1,000 | 3.2 → 1.4 | worker, 2.4x less | 0.0 → 0.0 | 17 → 17 | 2.1 → 3.3 | 3.4 → 4.7 | 1.0 → 1.0 | 1.7 → 1.5 |
| 10,000 | 8.5 → 2.6 | worker, 3.3x less | 0.0 → 0.0 | 17 → 17 | 8.2 → 9.2 | 8.8 → 11 | 1.0 → 1.0 | 3.7 → 2.1 |
| 50,000 | 21 → 8.6 | worker, 2.5x less | 0.0 → 0.0 | 17 → 17 | 20 → 32 | 23 → 34 | 1.0 → 1.0 | 13 → 5.1 |

### payload

A cheap selector returns many rows, so the result itself has to be copied between threads.

| rows returned | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | renders/dispatch | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| 10 | 7.6 → 0.5 | worker, 16x less | 0.0 → 0.0 | 17 → 17 | 7.1 → 6.5 | 9.0 → 8.6 | 1.0 → 1.0 | 2.3 → 1.4 |
| 1,000 | 7.0 → 1.2 | worker, 5.8x less | 0.0 → 0.0 | 17 → 17 | 6.8 → 5.9 | 7.9 → 8.3 | 1.0 → 1.0 | 2.3 → 1.5 |
| 10,000 | 7.9 → 5.5 | worker, 1.4x less | 0.0 → 0.0 | 17 → 17 | 7.0 → 9.8 | 8.1 → 11 | 1.0 → 1.0 | 2.5 → 2.2 |

### fanout-one

Many components each select their own row with a cheap selector and one row changes.

| subscribers | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | renders/dispatch | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| 10 | 7.5 → 0.5 | worker, 16x less | 0.0 → 0.0 | 17 → 17 | 7.0 → 6.6 | 8.5 → 8.3 | 1.0 → 1.0 | 2.7 → 1.4 |
| 100 | 7.5 → 0.5 | worker, 16x less | 0.0 → 0.0 | 17 → 17 | 6.9 → 6.4 | 8.5 → 7.8 | 1.0 → 1.0 | 3.5 → 1.6 |
| 500 | 7.7 → 0.6 | worker, 13x less | 0.0 → 0.0 | 17 → 17 | 7.0 → 6.7 | 8.4 → 8.3 | 1.0 → 1.0 | 4.2 → 2.4 |
| 2,000 | 7.5 → 0.8 | worker, 9.7x less | 0.0 → 0.0 | 17 → 17 | 6.7 → 5.7 | 8.5 → 8.3 | 1.0 → 1.0 | 6.6 → 5.0 |

### fanout-all

Many components select a value that changes on every dispatch.

| subscribers | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | renders/dispatch | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| 10 | 6.6 → 0.8 | worker, 8.7x less | 0.0 → 0.0 | 17 → 17 | 6.4 → 6.5 | 8.2 → 8.2 | 10 → 10 | 2.4 → 1.5 |
| 100 | 6.6 → 1.1 | worker, 6.0x less | 0.0 → 0.0 | 17 → 17 | 6.1 → 6.6 | 7.4 → 7.7 | 100 → 100 | 2.8 → 1.7 |
| 500 | 6.4 → 2.2 | worker, 2.9x less | 0.0 → 0.0 | 17 → 17 | 5.3 → 5.3 | 6.2 → 7.3 | 500 → 500 | 3.9 → 2.5 |
| 2,000 | 8.6 → 4.8 | worker, 1.8x less | 0.0 → 0.0 | 17 → 17 | 5.6 → 5.5 | 6.2 → 6.4 | 2,000 → 2,000 | 8.1 → 5.2 |

## Slower machine

Each real-world screen at its largest size, at full speed and with both the page and the worker slowed 4x. A fixed loop measured the slowdown as: main thread 4.1x, worker 4.1x.

Slowing the page also keeps the CPU from clocking down between updates. The full speed rows here do the same, so they are lower than in the tables above.

| screen | CPU | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | main heap, MB |
| :--- | :--- | ---: | :--- | ---: | ---: | ---: | ---: | ---: |
| Product search | full speed | 2.8 → 0.7 | worker, 3.9x less | 0.0 → 0.0 | 17 → 17 | 2.3 → 2.3 | 4.4 → 4.4 | 7.7 → 1.8 |
| Product search | 4x slower | 11 → 2.7 | worker, 4.1x less | 0.0 → 0.0 | 17 → 17 | 9.2 → 9.0 | 19 → 19 | 7.7 → 1.8 |
| Data grid scrolling | full speed | 1.1 → 1.0 | tie | 0.0 → 0.0 | 17 → 17 | 17 → 17 | 17 → 18 | 6.4 → 2.1 |
| Data grid scrolling | 4x slower | 3.6 → 4.6 | tie | 0.0 → 0.0 | 17 → 17 | 18 → 19 | 19 → 20 | 6.4 → 2.1 |
| Live prices | full speed | 5.5 → 1.1 | worker, 5.1x less | 0.0 → 0.0 | 17 → 17 | 5.4 → 5.3 | 6.1 → 6.2 | 3.8 → 2.0 |
| Live prices | 4x slower | 22 → 4.0 | worker, 5.5x less | 0.0 → 0.0 | 17 → 17 | 19 → 20 | 23 → 23 | 3.8 → 2.0 |
| Chat | full speed | 6.8 → 0.9 | worker, 7.4x less | 0.0 → 0.0 | 17 → 17 | 5.9 → 6.1 | 6.5 → 7.5 | 8.8 → 1.9 |
| Chat | 4x slower | 28 → 3.7 | worker, 7.6x less | 0.0 → 0.0 | 17 → 17 | 24 → 25 | 27 → 29 | 8.8 → 1.9 |
| Task board | full speed | 1.3 → 0.6 | worker, 2.0x less | 0.0 → 0.0 | 17 → 17 | 0.7 → 0.9 | 1.1 → 1.3 | 2.8 → 2.2 |
| Task board | 4x slower | 5.0 → 2.3 | worker, 2.2x less | 0.0 → 0.0 | 17 → 17 | 3.2 → 3.2 | 4.3 → 4.9 | 2.8 → 2.2 |
| Page switch | full speed | 14 → 14 | tie | 0.0 → 0.0 | 17 → 17 | 4.3 → 4.5 | 5.3 → 5.2 | 4.6 → 4.9 |
| Page switch | 4x slower | 56 → 56 | tie | 0.4 → 0.3 | 50 → 67 | 18 → 19 | 22 → 21 | 4.6 → 4.9 |
| Next page | full speed | 16 → 17 | tie | 0.0 → 0.0 | 17 → 17 | 5.3 → 7.3 | 6.0 → 11 | 12 → 18 |
| Next page | 4x slower | 65 → 81 | tie | 0.9 → 0.0 | 67 → 50 | 22 → 45 | 25 → 52 | 12 → 18 |
| Loading data | full speed | 51 → 0.7 | worker, 76x less | 0.0 → 0.0 | 33 → 17 | 51 → 42 | 52 → 47 | 6.1 → 1.6 |
| Loading data | 4x slower | 201 → 3.1 | worker, 65x less | 143 → 0.0 | 183 → 17 | 200 → 165 | 204 → 179 | 6.1 → 1.6 |
| Form typing | full speed | 1.1 → 1.1 | tie | 0.0 → 0.0 | 17 → 17 | 0.3 → 0.3 | 0.5 → 1.0 | 2.1 → 2.1 |
| Form typing | 4x slower | 4.4 → 4.0 | tie | 0.0 → 0.0 | 17 → 17 | 1.2 → 1.3 | 1.6 → 2.5 | 2.1 → 2.1 |
| Workspace first load | full speed | 218 → 5.0 | worker, 44x less | 40 → 0.0 | 83 → 17 | 218 → 220 | 247 → 254 | 158 → 2.1 |
| Workspace first load | 4x slower | 867 → 22 | worker, 40x less | 523 → 0.0 | 450 → 17 | 856 → 803 | 953 → 901 | 158 → 2.1 |
| Workspace live sync | full speed | 16 → 1.2 | worker, 13x less | 0.0 → 0.0 | 17 → 17 | 15 → 16 | 19 → 18 | 139 → 2.0 |
| Workspace live sync | 4x slower | 95 → 5.4 | worker, 18x less | 40 → 0.0 | 117 → 17 | 77 → 82 | 139 → 139 | 139 → 2.0 |
| Workspace filter | full speed | 13 → 1.0 | worker, 12x less | 0.0 → 0.0 | 17 → 17 | 12 → 12 | 16 → 16 | 133 → 2.2 |
| Workspace filter | 4x slower | 54 → 5.7 | worker, 9.5x less | 2.3 → 0.0 | 50 → 17 | 50 → 49 | 64 → 65 | 133 → 2.2 |
| Workspace switch team | full speed | 4.5 → 2.2 | worker, 2.0x less | 0.0 → 0.0 | 17 → 17 | 3.7 → 3.5 | 5.2 → 5.7 | 135 → 2.8 |
| Workspace switch team | 4x slower | 18 → 9.2 | worker, 2.0x less | 0.0 → 0.0 | 17 → 17 | 15 → 14 | 21 → 22 | 135 → 2.8 |
| Workspace open issue | full speed | 1.7 → 1.1 | tie | 0.0 → 0.0 | 17 → 17 | 0.9 → 0.9 | 1.1 → 1.2 | 135 → 2.0 |
| Workspace open issue | 4x slower | 6.1 → 3.5 | worker, 1.7x less | 0.0 → 0.0 | 17 → 17 | 3.5 → 3.2 | 4.0 → 4.7 | 135 → 2.0 |
| Workspace change status | full speed | 20 → 1.0 | worker, 19x less | 0.0 → 0.0 | 17 → 17 | 18 → 13 | 25 → 17 | 140 → 2.2 |
| Workspace change status | 4x slower | 82 → 5.8 | worker, 14x less | 28 → 0.0 | 100 → 17 | 74 → 105 | 114 → 135 | 140 → 2.2 |
