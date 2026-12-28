# Benchmark results

Chrome/159.0.8154.113, Apple M4 Max, 2026-12-28. Median of 3 runs, 20 dispatches each; latency percentiles pool every run.

Every cell reads **main thread store → worker store**. Lower is better. Regenerate with `npm run bench`.

## Real-world screens

### search

Someone types into a search box. Each keystroke filters and sorts the catalog, then updates 40 result cards and the category counts.

| products | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 5,000 | 3.2 → 3.2 | tie | 0.0 → 0.0 | 17 → 17 | 1.0 → 1.9 | 2.7 → 4.2 | 2.4 → 2.0 |
| 50,000 | 6.6 → 2.0 | worker, 3.3x less | 0.0 → 0.0 | 17 → 17 | 5.5 → 5.8 | 12 → 14 | 7.6 → 2.0 |

### grid

A virtualized table scrolls by 15 rows. Each new row mounts and reads its own order, joined to a customer.

| orders | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 10,000 | 5.4 → 4.2 | tie | 0.0 → 0.0 | 17 → 17 | 19 → 19 | 20 → 20 | 2.8 → 2.0 |
| 100,000 | 5.4 → 5.7 | tie | 0.0 → 0.0 | 17 → 17 | 19 → 20 | 20 → 21 | 6.3 → 2.0 |

### prices

Ten times a second, a tenth of all symbols change price. A 100 row watchlist, the portfolio total, and the top movers update.

| symbols | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 500 | 7.4 → 4.6 | worker, 1.6x less | 0.0 → 0.0 | 17 → 17 | 3.5 → 3.6 | 5.5 → 5.4 | 2.3 → 2.1 |
| 5,000 | 15 → 3.3 | worker, 4.6x less | 0.0 → 0.0 | 17 → 17 | 14 → 15 | 18 → 17 | 3.8 → 2.1 |

### chat

Five messages arrive at once, one in the open channel. The thread, 40 channel unread counts, and the total badge update.

| messages | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 2,000 | 5.0 → 3.1 | worker, 1.6x less | 0.0 → 0.0 | 17 → 17 | 2.4 → 2.9 | 3.2 → 4.0 | 2.7 → 2.0 |
| 20,000 | 8.4 → 1.5 | worker, 5.6x less | 0.0 → 0.0 | 17 → 17 | 7.1 → 7.7 | 8.3 → 9.2 | 8.7 → 2.0 |

### board

A card moves to another column on a board showing 200 cards. Both columns recompute their counts and points.

| tasks | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 400 | 2.4 → 2.3 | tie | 0.0 → 0.0 | 17 → 17 | 0.7 → 0.8 | 1.5 → 2.1 | 2.3 → 2.3 |
| 4,000 | 4.2 → 3.0 | tie | 0.0 → 0.0 | 17 → 17 | 2.1 → 2.6 | 3.9 → 4.9 | 2.7 → 2.3 |

### pages

Clicking a link replaces a page of connected components with another page of them.

| components | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 100 | 6.6 → 6.6 | tie | 0.0 → 0.0 | 17 → 17 | 1.4 → 2.8 | 3.2 → 4.7 | 2.1 → 2.2 |
| 1,000 | 18 → 22 | main, 1.2x less | 0.0 → 0.0 | 17 → 17 | 5.6 → 11 | 6.9 → 14 | 4.6 → 5.5 |

### form

Every keystroke goes through the store, which validates the whole form.

| fields | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: |
| 10 | 2.3 → 2.2 | tie | 0.0 → 0.0 | 17 → 17 | 0.8 → 0.9 | 1.1 → 1.3 | 1.6 → 1.6 |
| 100 | 4.0 → 3.9 | tie | 0.0 → 0.0 | 17 → 17 | 0.8 → 1.1 | 1.3 → 1.5 | 2.0 → 2.1 |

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
| 1,000 | 2.9 → 0.9 | worker, 3.3x less | 0.0 → 0.0 | 17 → 17 | 2.2 → 2.3 | 2.5 → 2.8 | 1.0 → 1.0 | 1.6 → 1.4 |
| 10,000 | 8.5 → 0.3 | worker, 28x less | 0.0 → 0.0 | 17 → 17 | 7.6 → 7.3 | 9.7 → 9.8 | 1.0 → 1.0 | 2.3 → 1.4 |
| 50,000 | 19 → 0.4 | worker, 43x less | 0.0 → 0.0 | 33 → 17 | 19 → 21 | 22 → 22 | 1.0 → 1.0 | 5.6 → 1.4 |
| 200,000 | 76 → 0.5 | worker, 146x less | 25 → 0.0 | 67 → 17 | 76 → 75 | 82 → 79 | 1.0 → 1.0 | 19 → 1.4 |

### reduce

An Immer reducer rewrites every item and the UI reads a tiny summary.

| items | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | renders/dispatch | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1,000 | 7.4 → 0.5 | worker, 14x less | 0.0 → 0.0 | 17 → 17 | 7.3 → 6.4 | 8.4 → 8.8 | 1.0 → 1.0 | 1.6 → 1.4 |
| 10,000 | 21 → 0.4 | worker, 58x less | 0.0 → 0.0 | 17 → 17 | 21 → 23 | 24 → 24 | 1.0 → 1.0 | 2.8 → 1.4 |
| 50,000 | 107 → 0.7 | worker, 153x less | 56 → 0.0 | 100 → 17 | 105 → 103 | 111 → 107 | 1.0 → 1.0 | 8.0 → 1.4 |

### stream

Updates arrive 60 times a second whether or not the last one finished, each re-running the dashboard selector.

| items | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | renders/dispatch | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1,000 | 2.1 → 0.6 | worker, 3.6x less | 0.0 → 0.0 | 17 → 17 | 2.1 → 2.3 | 3.5 → 3.7 | 1.0 → 1.0 | 1.6 → 1.4 |
| 10,000 | 5.8 → 0.3 | worker, 19x less | 0.0 → 0.0 | 17 → 17 | 6.1 → 5.2 | 7.1 → 6.6 | 1.0 → 1.0 | 2.3 → 1.4 |
| 50,000 | 18 → 0.2 | worker, 91x less | 0.0 → 0.0 | 17 → 17 | 59 → 34 | 110 → 44 | 1.0 → 1.0 | 5.6 → 1.4 |

### ingest

The main thread parses a JSON response and dispatches all of it into the store.

| items | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | renders/dispatch | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1,000 | 2.6 → 0.8 | worker, 3.4x less | 0.0 → 0.0 | 17 → 17 | 2.0 → 1.2 | 3.6 → 4.0 | 1.0 → 1.0 | 1.7 → 1.5 |
| 10,000 | 8.2 → 2.6 | worker, 3.1x less | 0.0 → 0.0 | 17 → 17 | 8.2 → 9.1 | 11 → 11 | 1.0 → 1.0 | 3.6 → 2.1 |
| 50,000 | 22 → 8.7 | worker, 2.5x less | 0.0 → 0.0 | 17 → 17 | 21 → 33 | 23 → 35 | 1.0 → 1.0 | 13 → 5.1 |

### payload

A cheap selector returns many rows, so the result itself has to be copied between threads.

| rows returned | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | renders/dispatch | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| 10 | 5.3 → 0.5 | worker, 11x less | 0.0 → 0.0 | 17 → 17 | 4.8 → 4.1 | 7.4 → 8.4 | 1.0 → 1.0 | 2.3 → 1.4 |
| 1,000 | 4.9 → 1.0 | worker, 5.1x less | 0.0 → 0.0 | 17 → 17 | 4.1 → 5.7 | 7.4 → 7.8 | 1.0 → 1.0 | 2.3 → 1.5 |
| 10,000 | 8.3 → 3.1 | tie | 0.0 → 0.0 | 17 → 17 | 6.3 → 6.6 | 8.9 → 9.4 | 1.0 → 1.0 | 2.5 → 2.9 |

### fanout-one

Many components each select their own row with a cheap selector and one row changes.

| subscribers | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | renders/dispatch | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| 10 | 8.3 → 0.6 | worker, 13x less | 0.0 → 0.0 | 17 → 17 | 7.3 → 6.3 | 8.8 → 8.6 | 1.0 → 1.0 | 2.6 → 1.4 |
| 100 | 8.2 → 0.7 | worker, 12x less | 0.0 → 0.0 | 17 → 17 | 7.6 → 6.8 | 9.0 → 9.0 | 1.0 → 1.0 | 3.4 → 1.7 |
| 500 | 8.4 → 0.7 | worker, 12x less | 0.0 → 0.0 | 17 → 17 | 7.7 → 3.7 | 9.1 → 9.1 | 1.0 → 1.0 | 4.1 → 2.7 |
| 2,000 | 7.9 → 0.9 | worker, 8.6x less | 0.0 → 0.0 | 17 → 17 | 5.9 → 6.6 | 9.1 → 9.0 | 1.0 → 1.0 | 6.5 → 5.9 |

### fanout-all

Many components select a value that changes on every dispatch.

| subscribers | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | renders/dispatch | main heap, MB |
| ---: | ---: | :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| 10 | 4.3 → 0.7 | worker, 5.8x less | 0.0 → 0.0 | 17 → 17 | 3.4 → 3.7 | 7.4 → 8.4 | 10 → 10 | 2.4 → 1.5 |
| 100 | 6.5 → 1.2 | worker, 5.3x less | 0.0 → 0.0 | 17 → 17 | 5.6 → 6.5 | 8.2 → 8.0 | 100 → 100 | 2.7 → 1.8 |
| 500 | 6.5 → 2.7 | worker, 2.4x less | 0.0 → 0.0 | 17 → 17 | 4.8 → 5.1 | 8.3 → 6.8 | 500 → 500 | 3.9 → 3.1 |
| 2,000 | 8.1 → 6.2 | tie | 0.0 → 0.0 | 17 → 17 | 5.0 → 6.4 | 6.2 → 7.4 | 2,000 → 2,000 | 8.1 → 7.3 |
