# Benchmark results

Chrome/159.0.8154.113, Apple M4 Max, 2026-12-28. Median of 3 runs, 20 dispatches each; latency percentiles pool every run.

Every cell reads **main thread store → worker store**. Lower is better. Regenerate with `npm run bench`.

## Real-world screens

### search

Someone types into a search box. Each keystroke filters and sorts the catalog, then updates 40 result cards and the category counts.

| products | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 5,000 | 3.7 → 3.0 | tie | 0.0 → 0.0 | 17 → 17 | 1.7 → 1.9 | 4.0 → 4.0 | 2.5 → 1.8 |
| 50,000 | 6.7 → 1.3 | worker, 5.0x less | 0.0 → 0.0 | 17 → 17 | 5.4 → 4.0 | 15 → 10 | 7.7 → 1.8 |

### grid

A virtualized table scrolls by 15 rows. Each new row mounts and reads its own order, joined to a customer.

| orders | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 10,000 | 4.0 → 5.3 | tie | 0.0 → 0.0 | 17 → 17 | 19 → 19 | 20 → 21 | 2.8 → 2.1 |
| 100,000 | 4.7 → 4.8 | tie | 0.0 → 0.0 | 17 → 17 | 19 → 19 | 20 → 21 | 6.4 → 2.1 |

### prices

Ten times a second, a tenth of all symbols change price. A 100 row watchlist, the portfolio total, and the top movers update.

| symbols | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 500 | 6.5 → 2.9 | worker, 2.2x less | 0.0 → 0.0 | 17 → 17 | 3.5 → 2.4 | 4.8 → 4.9 | 2.3 → 2.0 |
| 5,000 | 17 → 2.8 | worker, 6.1x less | 0.0 → 0.0 | 17 → 17 | 14 → 13 | 17 → 18 | 3.8 → 2.0 |

### chat

Five messages arrive at once, one in the open channel. The thread, 40 channel unread counts, and the total badge update.

| messages | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 2,000 | 5.5 → 3.5 | worker, 1.6x less | 0.0 → 0.0 | 17 → 17 | 3.0 → 3.5 | 4.5 → 5.2 | 2.7 → 1.9 |
| 20,000 | 9.9 → 1.2 | worker, 8.2x less | 0.0 → 0.0 | 17 → 17 | 8.9 → 9.4 | 9.5 → 10 | 8.8 → 1.9 |

### board

A card moves to another column on a board showing 200 cards. Both columns recompute their counts and points.

| tasks | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 400 | 3.7 → 3.4 | tie | 0.0 → 0.0 | 17 → 17 | 1.3 → 1.2 | 1.6 → 1.9 | 2.3 → 2.1 |
| 4,000 | 5.4 → 3.0 | worker, 1.8x less | 0.0 → 0.0 | 17 → 17 | 3.1 → 3.0 | 4.9 → 5.0 | 2.7 → 2.1 |

### pages

Clicking a link goes back and forth between two pages of connected components.

| components | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 100 | 7.1 → 7.8 | tie | 0.0 → 0.0 | 17 → 17 | 2.0 → 2.3 | 3.4 → 3.4 | 2.1 → 2.0 |
| 1,000 | 17 → 18 | tie | 0.0 → 0.0 | 17 → 17 | 5.5 → 5.8 | 6.7 → 6.2 | 4.6 → 4.8 |

### browse

Clicking Next shows another page of a list. Every row is a connected component whose record was never on screen before.

| components | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 100 | 7.3 → 8.1 | tie | 0.0 → 0.0 | 17 → 17 | 2.1 → 3.4 | 3.9 → 5.3 | 2.8 → 3.4 |
| 1,000 | 19 → 21 | tie | 0.0 → 0.0 | 17 → 17 | 6.3 → 9.0 | 7.3 → 13 | 12 → 18 |

### load

Clicking Refresh runs a thunk that fetches a JSON response and stores all of it. The screen shows the count and the top 20.

| posts | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 5,000 | 7.9 → 0.6 | worker, 14x less | 0.0 → 0.0 | 17 → 17 | 8.3 → 7.6 | 9.4 → 8.6 | 2.2 → 1.6 |
| 50,000 | 49 → 0.7 | worker, 72x less | 0.0 → 0.0 | 34 → 17 | 50 → 41 | 51 → 42 | 6.1 → 1.6 |

### form

Every keystroke goes through the store, which validates the whole form.

| fields | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 10 | 1.8 → 1.8 | tie | 0.0 → 0.0 | 17 → 17 | 0.6 → 0.7 | 0.8 → 1.1 | 1.6 → 1.6 |
| 100 | 3.9 → 3.8 | tie | 0.0 → 0.0 | 17 → 17 | 0.8 → 0.8 | 1.2 → 1.4 | 2.0 → 2.0 |

What an input holds after real key presses, when its value lives in the store:

| typed | main thread store | worker store |
|:---|:---|:---|
| `the quick brown fox`, as fast as possible | `the quick brown fox` | `x` |
| `abcd`, then `XY` after the `a`, 50 ms per key | `aXYbcd` | `aXbcdY` |

## Single costs

### derive

One item changes and a dashboard selector filters, groups, and sorts the whole store.

| items | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | renders/dispatch | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1,000 | 2.8 → 0.7 | worker, 4.1x less | 0.0 → 0.0 | 17 → 17 | 2.2 → 2.3 | 2.5 → 2.6 | 1.0 → 1.0 | 1.6 → 1.4 |
| 10,000 | 8.5 → 0.3 | worker, 25x less | 0.0 → 0.0 | 17 → 17 | 7.8 → 7.6 | 9.6 → 9.6 | 1.0 → 1.0 | 2.3 → 1.4 |
| 50,000 | 19 → 0.3 | worker, 69x less | 0.0 → 0.0 | 17 → 17 | 19 → 21 | 22 → 22 | 1.0 → 1.0 | 5.7 → 1.4 |
| 200,000 | 75 → 0.4 | worker, 188x less | 23 → 0.0 | 83 → 17 | 74 → 74 | 77 → 77 | 1.0 → 1.0 | 19 → 1.4 |

### reduce

An Immer reducer rewrites every item and the UI reads a tiny summary.

| items | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | renders/dispatch | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1,000 | 8.0 → 0.4 | worker, 19x less | 0.0 → 0.0 | 17 → 17 | 7.5 → 6.8 | 8.9 → 8.8 | 1.0 → 1.0 | 1.7 → 1.3 |
| 10,000 | 24 → 0.3 | worker, 89x less | 0.0 → 0.0 | 33 → 17 | 23 → 23 | 25 → 24 | 1.0 → 1.0 | 2.8 → 1.3 |
| 50,000 | 102 → 0.4 | worker, 233x less | 52 → 0.0 | 100 → 17 | 102 → 100 | 107 → 103 | 1.0 → 1.0 | 8.0 → 1.3 |

### stream

Updates arrive 60 times a second whether or not the last one finished, each re-running the dashboard selector.

| items | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | renders/dispatch | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1,000 | 2.3 → 0.5 | worker, 4.7x less | 0.0 → 0.0 | 17 → 17 | 2.8 → 2.7 | 4.7 → 4.7 | 1.0 → 1.0 | 1.6 → 1.4 |
| 10,000 | 5.6 → 0.2 | worker, 26x less | 0.0 → 0.0 | 17 → 17 | 6.8 → 5.2 | 10 → 7.5 | 1.0 → 1.0 | 2.3 → 1.4 |
| 50,000 | 18 → 0.2 | worker, 117x less | 0.0 → 0.0 | 17 → 17 | 55 → 29 | 104 → 33 | 1.0 → 1.0 | 5.7 → 1.4 |

### ingest

The main thread parses a JSON response and dispatches all of it into the store.

| items | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | renders/dispatch | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1,000 | 3.7 → 1.5 | worker, 2.5x less | 0.0 → 0.0 | 17 → 17 | 3.2 → 3.8 | 3.5 → 5.0 | 1.0 → 1.0 | 1.7 → 1.5 |
| 10,000 | 8.9 → 2.7 | worker, 3.3x less | 0.0 → 0.0 | 17 → 17 | 8.6 → 9.3 | 9.5 → 10 | 1.0 → 1.0 | 3.6 → 2.1 |
| 50,000 | 24 → 8.6 | worker, 2.8x less | 0.0 → 0.0 | 33 → 17 | 23 → 32 | 24 → 35 | 1.0 → 1.0 | 13 → 5.1 |

### payload

A cheap selector returns many rows, so the result itself has to be copied between threads.

| rows returned | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | renders/dispatch | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| 10 | 7.9 → 0.5 | worker, 17x less | 0.0 → 0.0 | 17 → 17 | 7.3 → 6.7 | 9.2 → 9.1 | 1.0 → 1.0 | 2.3 → 1.4 |
| 1,000 | 8.3 → 1.3 | worker, 6.3x less | 0.0 → 0.0 | 17 → 17 | 7.8 → 7.8 | 9.3 → 9.2 | 1.0 → 1.0 | 2.3 → 1.5 |
| 10,000 | 9.0 → 5.6 | worker, 1.6x less | 0.0 → 0.0 | 17 → 17 | 8.1 → 9.9 | 9.2 → 10 | 1.0 → 1.0 | 2.5 → 2.2 |

### fanout-one

Many components each select their own row with a cheap selector and one row changes.

| subscribers | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | renders/dispatch | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| 10 | 8.1 → 0.5 | worker, 17x less | 0.0 → 0.0 | 17 → 17 | 7.6 → 7.1 | 8.9 → 8.6 | 1.0 → 1.0 | 2.7 → 1.4 |
| 100 | 8.3 → 0.5 | worker, 18x less | 0.0 → 0.0 | 17 → 17 | 7.8 → 7.0 | 9.0 → 8.8 | 1.0 → 1.0 | 3.4 → 1.6 |
| 500 | 8.3 → 0.6 | worker, 14x less | 0.0 → 0.0 | 17 → 17 | 7.6 → 7.1 | 9.0 → 9.1 | 1.0 → 1.0 | 4.1 → 2.4 |
| 2,000 | 8.3 → 0.9 | worker, 9.7x less | 0.0 → 0.0 | 17 → 17 | 7.7 → 7.1 | 8.7 → 9.3 | 1.0 → 1.0 | 6.6 → 5.0 |

### fanout-all

Many components select a value that changes on every dispatch.

| subscribers | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | renders/dispatch | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| 10 | 6.9 → 0.7 | worker, 9.3x less | 0.0 → 0.0 | 17 → 17 | 6.9 → 6.9 | 8.9 → 8.7 | 10 → 10 | 2.4 → 1.4 |
| 100 | 6.9 → 1.1 | worker, 6.3x less | 0.0 → 0.0 | 17 → 17 | 6.7 → 6.6 | 7.9 → 8.2 | 100 → 100 | 2.7 → 1.7 |
| 500 | 6.6 → 2.1 | worker, 3.1x less | 0.0 → 0.0 | 17 → 17 | 5.5 → 5.3 | 8.1 → 7.4 | 500 → 500 | 3.9 → 2.5 |
| 2,000 | 8.6 → 4.7 | worker, 1.8x less | 0.0 → 0.0 | 17 → 17 | 5.5 → 5.3 | 6.4 → 6.2 | 2,000 → 2,000 | 8.1 → 5.2 |

## Slower machine

Each real-world screen at its largest size, at full speed and with both the page and the worker slowed 4x. A fixed loop measured the slowdown as: main thread 4.2x, worker 4.2x.

Slowing the page also keeps the CPU from clocking down between updates. The full speed rows here do the same, so they are lower than in the tables above.

| screen | CPU | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | main heap, MB |
| :--- | :--- | ---: | :--- | ---: | ---: | ---: | ---: | ---: |
| Product search | full speed | 2.7 → 0.7 | worker, 4.1x less | 0.0 → 0.0 | 17 → 17 | 2.3 → 2.3 | 4.6 → 4.5 | 7.7 → 1.8 |
| Product search | 4x slower | 10 → 2.5 | worker, 4.2x less | 0.0 → 0.0 | 17 → 17 | 8.8 → 8.8 | 19 → 18 | 7.7 → 1.8 |
| Data grid scrolling | full speed | 1.6 → 1.6 | tie | 0.0 → 0.0 | 17 → 17 | 17 → 17 | 19 → 19 | 6.4 → 2.1 |
| Data grid scrolling | 4x slower | 10 → 10 | tie | 0.0 → 0.0 | 17 → 17 | 20 → 21 | 22 → 23 | 6.4 → 2.1 |
| Live prices | full speed | 5.5 → 1.5 | worker, 3.7x less | 0.0 → 0.0 | 17 → 17 | 5.4 → 5.9 | 7.6 → 7.2 | 3.8 → 2.0 |
| Live prices | 4x slower | 22 → 3.8 | worker, 5.9x less | 0.0 → 0.0 | 17 → 17 | 20 → 20 | 23 → 22 | 3.8 → 2.0 |
| Chat | full speed | 6.8 → 0.9 | worker, 7.8x less | 0.0 → 0.0 | 17 → 17 | 5.8 → 6.0 | 6.7 → 7.5 | 8.8 → 1.9 |
| Chat | 4x slower | 27 → 3.4 | worker, 7.8x less | 0.0 → 0.0 | 33 → 17 | 24 → 24 | 26 → 27 | 8.8 → 1.9 |
| Task board | full speed | 1.3 → 0.6 | worker, 2.1x less | 0.0 → 0.0 | 17 → 17 | 0.8 → 0.8 | 1.1 → 1.1 | 2.7 → 2.1 |
| Task board | 4x slower | 4.8 → 2.2 | worker, 2.2x less | 0.0 → 0.0 | 17 → 17 | 2.9 → 3.1 | 4.0 → 4.5 | 2.7 → 2.1 |
| Page switch | full speed | 14 → 14 | tie | 0.0 → 0.0 | 17 → 17 | 4.3 → 4.4 | 5.2 → 6.6 | 4.6 → 4.9 |
| Page switch | 4x slower | 56 → 56 | tie | 0.4 → 0.5 | 50 → 50 | 17 → 19 | 20 → 27 | 4.6 → 4.9 |
| Next page | full speed | 16 → 17 | tie | 0.0 → 0.0 | 17 → 17 | 5.1 → 7.2 | 5.7 → 11 | 12 → 18 |
| Next page | 4x slower | 62 → 78 | main, 1.3x less | 0.8 → 0.0 | 67 → 50 | 21 → 44 | 24 → 49 | 12 → 18 |
| Loading data | full speed | 50 → 0.6 | worker, 80x less | 0.0 → 0.0 | 33 → 17 | 51 → 41 | 52 → 42 | 6.1 → 1.6 |
| Loading data | 4x slower | 198 → 2.2 | worker, 92x less | 139 → 0.0 | 183 → 17 | 197 → 160 | 200 → 164 | 6.1 → 1.6 |
| Form typing | full speed | 1.0 → 0.9 | tie | 0.0 → 0.0 | 17 → 17 | 0.2 → 0.2 | 0.5 → 1.0 | 2.0 → 2.0 |
| Form typing | 4x slower | 3.7 → 3.5 | tie | 0.0 → 0.0 | 17 → 17 | 0.8 → 0.9 | 1.3 → 2.9 | 2.0 → 2.0 |
