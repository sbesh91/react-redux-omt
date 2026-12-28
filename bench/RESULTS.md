# Benchmark results

Chrome/159.0.8154.113, Apple M4 Max, 2026-12-28. Median of 3 runs, 20 dispatches each; latency percentiles pool every run.

Every cell reads **main thread store → worker store**. Lower is better. Regenerate with `npm run bench`.

## Real-world screens

### search

Someone types into a search box. Each keystroke filters and sorts the catalog, then updates 40 result cards and the category counts.

| products | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 5,000 | 3.1 → 2.3 | tie | 0.0 → 0.0 | 17 → 17 | 1.0 → 1.0 | 3.0 → 3.0 | 2.4 → 2.0 |
| 50,000 | 5.0 → 1.5 | worker, 3.3x less | 0.0 → 0.0 | 17 → 17 | 3.4 → 3.7 | 8.3 → 7.5 | 7.6 → 2.0 |

### grid

A virtualized table scrolls by 15 rows. Each new row mounts and reads its own order, joined to a customer.

| orders | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 10,000 | 4.6 → 4.6 | tie | 0.0 → 0.0 | 17 → 17 | 18 → 19 | 19 → 21 | 2.8 → 2.0 |
| 100,000 | 4.9 → 5.2 | tie | 0.0 → 0.0 | 17 → 17 | 19 → 20 | 20 → 21 | 6.3 → 2.0 |

### prices

Ten times a second, a tenth of all symbols change price. A 100 row watchlist, the portfolio total, and the top movers update.

| symbols | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 500 | 5.2 → 3.4 | tie | 0.0 → 0.0 | 17 → 17 | 2.4 → 3.3 | 5.0 → 5.5 | 2.3 → 2.1 |
| 5,000 | 17 → 3.6 | worker, 4.7x less | 0.0 → 0.0 | 17 → 17 | 15 → 14 | 18 → 18 | 3.8 → 2.1 |

### chat

Five messages arrive at once, one in the open channel. The thread, 40 channel unread counts, and the total badge update.

| messages | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 2,000 | 5.2 → 3.4 | worker, 1.6x less | 0.0 → 0.0 | 17 → 17 | 2.6 → 2.8 | 3.7 → 4.1 | 2.7 → 2.0 |
| 20,000 | 8.8 → 1.4 | worker, 6.1x less | 0.0 → 0.0 | 17 → 17 | 7.5 → 6.8 | 8.8 → 8.7 | 8.7 → 2.0 |

### board

A card moves to another column on a board showing 200 cards. Both columns recompute their counts and points.

| tasks | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 400 | 3.8 → 3.8 | tie | 0.0 → 0.0 | 17 → 17 | 1.0 → 1.6 | 2.0 → 2.3 | 2.3 → 2.3 |
| 4,000 | 5.4 → 3.7 | worker, 1.5x less | 0.0 → 0.0 | 17 → 17 | 2.7 → 3.1 | 4.6 → 4.4 | 2.7 → 2.3 |

### pages

Clicking a link replaces a page of connected components with another page of them.

| components | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 100 | 7.4 → 7.0 | tie | 0.0 → 0.0 | 17 → 17 | 2.4 → 4.3 | 3.2 → 5.5 | 2.1 → 2.2 |
| 1,000 | 17 → 61 | main, 3.5x less | 0.0 → 0.0 | 17 → 50 | 5.5 → 52 | 6.6 → 63 | 4.6 → 4.9 |

### form

Every keystroke goes through the store, which validates the whole form.

| fields | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 10 | 1.8 → 2.2 | tie | 0.0 → 0.0 | 17 → 17 | 0.6 → 0.8 | 1.0 → 1.4 | 1.6 → 1.6 |
| 100 | 4.1 → 3.4 | tie | 0.0 → 0.0 | 17 → 17 | 0.9 → 0.8 | 1.4 → 1.4 | 2.0 → 2.1 |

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
| 1,000 | 2.5 → 0.7 | worker, 3.5x less | 0.0 → 0.0 | 17 → 17 | 1.7 → 1.4 | 2.6 → 2.8 | 1.0 → 1.0 | 1.6 → 1.4 |
| 10,000 | 5.0 → 0.4 | worker, 12x less | 0.0 → 0.0 | 17 → 17 | 4.7 → 4.6 | 8.4 → 8.0 | 1.0 → 1.0 | 2.3 → 1.4 |
| 50,000 | 19 → 0.5 | worker, 40x less | 0.0 → 0.0 | 17 → 17 | 19 → 21 | 22 → 22 | 1.0 → 1.0 | 5.6 → 1.4 |
| 200,000 | 77 → 0.5 | worker, 144x less | 26 → 0.0 | 67 → 17 | 76 → 76 | 80 → 79 | 1.0 → 1.0 | 19 → 1.4 |

### reduce

An Immer reducer rewrites every item and the UI reads a tiny summary.

| items | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | renders/dispatch | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1,000 | 7.4 → 0.5 | worker, 14x less | 0.0 → 0.0 | 17 → 17 | 7.2 → 5.2 | 8.6 → 8.5 | 1.0 → 1.0 | 1.6 → 1.4 |
| 10,000 | 24 → 0.4 | worker, 68x less | 0.0 → 0.0 | 17 → 17 | 24 → 23 | 25 → 25 | 1.0 → 1.0 | 2.8 → 1.4 |
| 50,000 | 106 → 0.6 | worker, 169x less | 55 → 0.0 | 100 → 17 | 105 → 101 | 109 → 106 | 1.0 → 1.0 | 8.0 → 1.4 |

### stream

Updates arrive 60 times a second whether or not the last one finished, each re-running the dashboard selector.

| items | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | renders/dispatch | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1,000 | 2.3 → 0.5 | worker, 4.2x less | 0.0 → 0.0 | 17 → 17 | 2.4 → 2.2 | 3.8 → 3.6 | 1.0 → 1.0 | 1.6 → 1.4 |
| 10,000 | 4.8 → 0.2 | worker, 20x less | 0.0 → 0.0 | 17 → 17 | 5.4 → 5.3 | 7.9 → 6.6 | 1.0 → 1.0 | 2.3 → 1.4 |
| 50,000 | 18 → 0.3 | worker, 68x less | 0.0 → 0.0 | 17 → 17 | 58 → 39 | 113 → 55 | 1.0 → 1.0 | 5.6 → 1.4 |

### ingest

The main thread parses a JSON response and dispatches all of it into the store.

| items | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | renders/dispatch | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1,000 | 1.3 → 0.8 | tie | 0.0 → 0.0 | 17 → 17 | 0.6 → 1.1 | 2.0 → 4.0 | 1.0 → 1.0 | 1.7 → 1.5 |
| 10,000 | 8.3 → 2.2 | worker, 3.9x less | 0.0 → 0.0 | 17 → 17 | 8.1 → 6.9 | 11 → 10 | 1.0 → 1.0 | 3.6 → 2.1 |
| 50,000 | 22 → 8.8 | worker, 2.4x less | 0.0 → 0.0 | 17 → 17 | 21 → 33 | 23 → 34 | 1.0 → 1.0 | 13 → 5.1 |

### payload

A cheap selector returns many rows, so the result itself has to be copied between threads.

| rows returned | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | renders/dispatch | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| 10 | 7.5 → 0.7 | worker, 11x less | 0.0 → 0.0 | 17 → 17 | 7.0 → 7.3 | 9.1 → 9.5 | 1.0 → 1.0 | 2.3 → 1.4 |
| 1,000 | 8.2 → 1.0 | worker, 8.3x less | 0.0 → 0.0 | 17 → 17 | 7.5 → 7.4 | 8.7 → 8.6 | 1.0 → 1.0 | 2.3 → 1.5 |
| 10,000 | 7.9 → 3.6 | worker, 2.2x less | 0.0 → 0.0 | 17 → 17 | 7.1 → 8.1 | 7.5 → 9.5 | 1.0 → 1.0 | 2.5 → 2.9 |

### fanout-one

Many components each select their own row with a cheap selector and one row changes.

| subscribers | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | renders/dispatch | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| 10 | 7.5 → 0.6 | worker, 12x less | 0.0 → 0.0 | 17 → 17 | 6.7 → 6.6 | 7.5 → 8.1 | 1.0 → 1.0 | 2.6 → 1.4 |
| 100 | 7.6 → 0.5 | worker, 14x less | 0.0 → 0.0 | 17 → 17 | 7.3 → 6.7 | 9.1 → 8.8 | 1.0 → 1.0 | 3.4 → 1.7 |
| 500 | 8.5 → 0.7 | worker, 13x less | 0.0 → 0.0 | 17 → 17 | 7.5 → 7.2 | 9.1 → 9.2 | 1.0 → 1.0 | 4.1 → 2.7 |
| 2,000 | 8.3 → 1.2 | worker, 7.2x less | 0.0 → 0.0 | 17 → 17 | 7.7 → 7.4 | 9.2 → 9.0 | 1.0 → 1.0 | 6.5 → 6.0 |

### fanout-all

Many components select a value that changes on every dispatch.

| subscribers | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | renders/dispatch | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| 10 | 6.8 → 0.9 | worker, 7.8x less | 0.0 → 0.0 | 17 → 17 | 6.8 → 6.8 | 7.9 → 7.9 | 10 → 10 | 2.4 → 1.5 |
| 100 | 6.8 → 1.2 | worker, 5.8x less | 0.0 → 0.0 | 17 → 17 | 6.0 → 4.6 | 7.5 → 7.9 | 100 → 100 | 2.7 → 1.9 |
| 500 | 6.2 → 2.7 | worker, 2.3x less | 0.0 → 0.0 | 17 → 17 | 4.5 → 5.1 | 5.8 → 7.2 | 500 → 500 | 3.9 → 3.1 |
| 2,000 | 9.0 → 6.9 | worker, 1.3x less | 0.0 → 0.0 | 17 → 17 | 5.7 → 7.2 | 6.6 → 8.2 | 2,000 → 2,000 | 8.1 → 7.3 |
