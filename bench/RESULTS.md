# Benchmark results

Chrome/159.0.8154.113, Apple M4 Max, 2026-12-28. Median of 3 runs, 20 dispatches each; latency percentiles pool every run.

Every cell reads **main thread store → worker store**. Lower is better. Regenerate with `npm run bench`.

## Real-world screens

### search

Someone types into a search box. Each keystroke filters and sorts the catalog, then updates 40 result cards and the category counts.

| products | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 5,000 | 3.0 → 2.6 | tie | 0.0 → 0.0 | 17 → 17 | 1.1 → 1.3 | 3.1 → 3.2 | 2.5 → 1.8 |
| 50,000 | 6.4 → 1.9 | worker, 3.3x less | 0.0 → 0.0 | 17 → 17 | 5.1 → 5.3 | 11 → 11 | 7.7 → 1.8 |

### grid

A virtualized table scrolls by 15 rows. Each new row mounts and reads its own order, joined to a customer.

| orders | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 10,000 | 2.6 → 2.3 | tie | 0.0 → 0.0 | 17 → 17 | 18 → 18 | 19 → 20 | 2.8 → 2.1 |
| 100,000 | 3.4 → 3.1 | tie | 0.0 → 0.0 | 17 → 17 | 18 → 18 | 19 → 20 | 6.4 → 2.1 |

### prices

Ten times a second, a tenth of all symbols change price. A 100 row watchlist, the portfolio total, and the top movers update.

| symbols | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 500 | 5.1 → 2.9 | worker, 1.7x less | 0.0 → 0.0 | 17 → 17 | 2.4 → 2.3 | 3.6 → 4.3 | 2.3 → 2.0 |
| 5,000 | 11 → 2.2 | worker, 5.2x less | 0.0 → 0.0 | 17 → 17 | 9.1 → 11 | 14 → 14 | 3.8 → 2.0 |

### chat

Five messages arrive at once, one in the open channel. The thread, 40 channel unread counts, and the total badge update.

| messages | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 2,000 | 4.2 → 3.3 | worker, 1.3x less | 0.0 → 0.0 | 17 → 17 | 2.5 → 3.2 | 3.6 → 4.9 | 2.7 → 1.9 |
| 20,000 | 8.0 → 1.4 | worker, 5.7x less | 0.0 → 0.0 | 17 → 17 | 6.6 → 6.8 | 8.1 → 8.0 | 8.8 → 1.9 |

### board

A card moves to another column on a board showing 200 cards. Both columns recompute their counts and points.

| tasks | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 400 | 1.5 → 2.0 | tie | 0.0 → 0.0 | 17 → 17 | 0.5 → 0.6 | 1.2 → 1.7 | 2.3 → 2.1 |
| 4,000 | 4.3 → 1.2 | worker, 3.6x less | 0.0 → 0.0 | 17 → 17 | 2.5 → 1.1 | 3.4 → 3.8 | 2.7 → 2.1 |

### pages

Clicking a link goes back and forth between two pages of connected components.

| components | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 100 | 5.7 → 6.1 | tie | 0.0 → 0.0 | 17 → 17 | 1.8 → 1.9 | 2.2 → 2.3 | 2.1 → 2.0 |
| 1,000 | 16 → 16 | tie | 0.0 → 0.0 | 17 → 17 | 5.2 → 5.3 | 6.3 → 9.5 | 4.6 → 4.9 |

### browse

Clicking Next shows another page of a list. Every row is a connected component whose record was never on screen before.

| components | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 100 | 6.3 → 6.8 | tie | 0.0 → 0.0 | 17 → 17 | 0.9 → 2.8 | 2.6 → 3.9 | 2.8 → 3.4 |
| 1,000 | 18 → 20 | main, 1.1x less | 0.0 → 0.0 | 17 → 17 | 5.8 → 8.9 | 6.9 → 12 | 12 → 18 |

### load

Clicking Refresh runs a thunk that fetches a JSON response and stores all of it. The screen shows the count and the top 20.

| posts | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 5,000 | 6.4 → 0.9 | worker, 7.5x less | 0.0 → 0.0 | 17 → 17 | 6.4 → 6.1 | 9.9 → 9.8 | 2.2 → 1.6 |
| 50,000 | 52 → 1.0 | worker, 54x less | 0.0 → 0.0 | 33 → 17 | 53 → 43 | 54 → 44 | 6.1 → 1.6 |

### form

Every keystroke goes through the store, which validates the whole form.

| fields | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 10 | 1.6 → 1.6 | tie | 0.0 → 0.0 | 17 → 17 | 0.5 → 0.6 | 0.7 → 0.9 | 1.6 → 1.6 |
| 100 | 3.3 → 3.2 | tie | 0.0 → 0.0 | 17 → 17 | 0.7 → 0.8 | 0.9 → 1.3 | 2.0 → 2.0 |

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
| 1,000 | 1.9 → 0.7 | worker, 2.5x less | 0.0 → 0.0 | 17 → 17 | 1.2 → 1.4 | 1.4 → 2.5 | 1.0 → 1.0 | 1.6 → 1.4 |
| 10,000 | 8.6 → 0.6 | worker, 16x less | 0.0 → 0.0 | 17 → 17 | 8.3 → 7.7 | 9.7 → 10 | 1.0 → 1.0 | 2.3 → 1.4 |
| 50,000 | 19 → 0.5 | worker, 35x less | 0.0 → 0.0 | 33 → 17 | 19 → 19 | 21 → 20 | 1.0 → 1.0 | 5.7 → 1.4 |
| 200,000 | 79 → 0.7 | worker, 105x less | 28 → 0.0 | 67 → 17 | 78 → 78 | 84 → 82 | 1.0 → 1.0 | 19 → 1.4 |

### reduce

An Immer reducer rewrites every item and the UI reads a tiny summary.

| items | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | renders/dispatch | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1,000 | 7.5 → 0.6 | worker, 13x less | 0.0 → 0.0 | 17 → 17 | 7.2 → 7.2 | 8.1 → 9.0 | 1.0 → 1.0 | 1.7 → 1.3 |
| 10,000 | 23 → 0.5 | worker, 48x less | 0.0 → 0.0 | 17 → 17 | 22 → 22 | 24 → 24 | 1.0 → 1.0 | 2.8 → 1.3 |
| 50,000 | 109 → 0.9 | worker, 126x less | 58 → 0.0 | 117 → 17 | 108 → 105 | 112 → 107 | 1.0 → 1.0 | 8.0 → 1.3 |

### stream

Updates arrive 60 times a second whether or not the last one finished, each re-running the dashboard selector.

| items | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | renders/dispatch | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1,000 | 1.1 → 0.4 | worker, 2.6x less | 0.0 → 0.0 | 17 → 17 | 1.3 → 1.8 | 2.2 → 3.0 | 1.0 → 1.0 | 1.6 → 1.4 |
| 10,000 | 4.0 → 0.3 | worker, 12x less | 0.0 → 0.0 | 17 → 17 | 4.1 → 5.4 | 6.6 → 6.3 | 1.0 → 1.0 | 2.3 → 1.4 |
| 50,000 | 18 → 0.3 | worker, 69x less | 0.0 → 0.0 | 17 → 17 | 61 → 38 | 114 → 50 | 1.0 → 1.0 | 5.7 → 1.4 |

### ingest

The main thread parses a JSON response and dispatches all of it into the store.

| items | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | renders/dispatch | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1,000 | 2.3 → 1.1 | worker, 2.1x less | 0.0 → 0.0 | 17 → 17 | 1.8 → 1.8 | 2.8 → 4.2 | 1.0 → 1.0 | 1.7 → 1.5 |
| 10,000 | 7.9 → 2.7 | worker, 2.9x less | 0.0 → 0.0 | 17 → 17 | 7.1 → 8.7 | 9.2 → 9.7 | 1.0 → 1.0 | 3.6 → 2.1 |
| 50,000 | 23 → 9.4 | worker, 2.4x less | 0.0 → 0.0 | 17 → 17 | 22 → 33 | 23 → 35 | 1.0 → 1.0 | 13 → 5.1 |

### payload

A cheap selector returns many rows, so the result itself has to be copied between threads.

| rows returned | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | renders/dispatch | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| 10 | 6.1 → 0.6 | worker, 10x less | 0.0 → 0.0 | 17 → 17 | 5.3 → 4.8 | 7.1 → 7.6 | 1.0 → 1.0 | 2.3 → 1.4 |
| 1,000 | 4.6 → 0.8 | worker, 5.7x less | 0.0 → 0.0 | 17 → 17 | 4.0 → 3.0 | 6.8 → 7.3 | 1.0 → 1.0 | 2.3 → 1.5 |
| 10,000 | 6.7 → 5.4 | worker, 1.2x less | 0.0 → 0.0 | 17 → 17 | 5.9 → 9.3 | 7.9 → 11 | 1.0 → 1.0 | 2.5 → 2.2 |

### fanout-one

Many components each select their own row with a cheap selector and one row changes.

| subscribers | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | renders/dispatch | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| 10 | 6.7 → 0.6 | worker, 11x less | 0.0 → 0.0 | 17 → 17 | 6.1 → 4.5 | 8.1 → 8.3 | 1.0 → 1.0 | 2.7 → 1.4 |
| 100 | 7.4 → 0.7 | worker, 11x less | 0.0 → 0.0 | 17 → 17 | 6.7 → 6.3 | 8.3 → 8.1 | 1.0 → 1.0 | 3.4 → 1.6 |
| 500 | 5.9 → 0.8 | worker, 7.2x less | 0.0 → 0.0 | 17 → 17 | 5.9 → 5.5 | 8.2 → 8.2 | 1.0 → 1.0 | 4.1 → 2.4 |
| 2,000 | 7.2 → 0.9 | worker, 7.7x less | 0.0 → 0.0 | 17 → 17 | 5.9 → 4.6 | 8.3 → 7.3 | 1.0 → 1.0 | 6.6 → 5.0 |

### fanout-all

Many components select a value that changes on every dispatch.

| subscribers | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | renders/dispatch | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| 10 | 5.6 → 0.9 | worker, 6.0x less | 0.0 → 0.0 | 17 → 17 | 4.8 → 4.5 | 7.2 → 7.6 | 10 → 10 | 2.4 → 1.4 |
| 100 | 5.5 → 1.3 | worker, 4.1x less | 0.0 → 0.0 | 17 → 17 | 4.4 → 5.1 | 6.8 → 7.1 | 100 → 100 | 2.7 → 1.7 |
| 500 | 6.4 → 2.5 | worker, 2.6x less | 0.0 → 0.0 | 17 → 17 | 4.9 → 4.8 | 6.5 → 5.8 | 500 → 500 | 3.9 → 2.5 |
| 2,000 | 8.9 → 3.9 | worker, 2.3x less | 0.0 → 0.0 | 17 → 17 | 5.8 → 4.3 | 6.6 → 6.0 | 2,000 → 2,000 | 8.1 → 5.2 |
