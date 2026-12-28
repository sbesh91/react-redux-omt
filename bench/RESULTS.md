# Benchmark results

Chrome/159.0.8154.113, Apple M4 Max, 2026-12-28. Median of 3 runs, 20 dispatches each; latency percentiles pool every run.

Every cell reads **main thread store → worker store**. Lower is better. Regenerate with `npm run bench`.

## derive

One item changes and a dashboard selector filters, groups, and sorts the whole store.

| items | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | renders/dispatch | main heap, MB |
|---:|---:|:---|---:|---:|---:|---:|---:|---:|
| 1,000 | 1.3 → 0.7 | tie | 0.0 → 0.0 | 17 → 17 | 0.7 → 1.0 | 2.3 → 2.4 | 1.0 → 1.0 | 1.4 → 1.2 |
| 10,000 | 8.0 → 0.6 | worker, 14x less | 0.0 → 0.0 | 17 → 17 | 7.5 → 6.8 | 10 → 10 | 1.0 → 1.0 | 2.2 → 1.2 |
| 50,000 | 19 → 0.3 | worker, 62x less | 0.0 → 0.0 | 17 → 17 | 18 → 21 | 21 → 22 | 1.0 → 1.0 | 5.5 → 1.2 |
| 200,000 | 76 → 0.5 | worker, 148x less | 25 → 0.0 | 67 → 17 | 75 → 75 | 78 → 79 | 1.0 → 1.0 | 19 → 1.2 |

## reduce

An Immer reducer rewrites every item and the UI reads a tiny summary.

| items | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | renders/dispatch | main heap, MB |
|---:|---:|:---|---:|---:|---:|---:|---:|---:|
| 1,000 | 6.8 → 0.6 | worker, 12x less | 0.0 → 0.0 | 17 → 17 | 6.9 → 5.8 | 8.4 → 8.9 | 1.0 → 1.0 | 1.5 → 1.2 |
| 10,000 | 21 → 0.3 | worker, 71x less | 0.0 → 0.0 | 17 → 17 | 20 → 23 | 22 → 24 | 1.0 → 1.0 | 2.7 → 1.2 |
| 50,000 | 103 → 0.5 | worker, 209x less | 53 → 0.0 | 100 → 17 | 102 → 98 | 108 → 103 | 1.0 → 1.0 | 7.9 → 1.2 |

## stream

Updates arrive 60 times a second whether or not the last one finished, each re-running the dashboard selector.

| items | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | renders/dispatch | main heap, MB |
|---:|---:|:---|---:|---:|---:|---:|---:|---:|
| 1,000 | 1.9 → 0.5 | worker, 3.7x less | 0.0 → 0.0 | 17 → 17 | 2.4 → 2.3 | 3.5 → 4.1 | 1.0 → 1.0 | 1.4 → 1.2 |
| 10,000 | 5.6 → 0.3 | worker, 21x less | 0.0 → 0.0 | 17 → 17 | 6.1 → 5.7 | 7.5 → 6.8 | 1.0 → 1.0 | 2.2 → 1.2 |
| 50,000 | 18 → 0.2 | worker, 87x less | 0.0 → 0.0 | 17 → 17 | 54 → 31 | 103 → 41 | 1.0 → 1.0 | 5.5 → 1.2 |

## ingest

The main thread parses a JSON response and dispatches all of it into the store.

| items | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | renders/dispatch | main heap, MB |
|---:|---:|:---|---:|---:|---:|---:|---:|---:|
| 1,000 | 3.6 → 1.8 | worker, 1.9x less | 0.0 → 0.0 | 17 → 17 | 2.7 → 3.8 | 3.5 → 4.5 | 1.0 → 1.0 | 1.6 → 1.3 |
| 10,000 | 8.5 → 2.8 | worker, 3.1x less | 0.0 → 0.0 | 17 → 17 | 8.0 → 9.4 | 9.3 → 11 | 1.0 → 1.0 | 3.5 → 2.0 |
| 50,000 | 21 → 8.8 | worker, 2.4x less | 0.0 → 0.0 | 17 → 17 | 20 → 31 | 23 → 33 | 1.0 → 1.0 | 13 → 4.9 |

## payload

A cheap selector returns many rows, so the result itself has to be copied between threads.

| rows returned | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | renders/dispatch | main heap, MB |
|---:|---:|:---|---:|---:|---:|---:|---:|---:|
| 10 | 7.6 → 0.6 | worker, 12x less | 0.0 → 0.0 | 17 → 17 | 7.1 → 7.4 | 8.8 → 8.7 | 1.0 → 1.0 | 2.1 → 1.2 |
| 1,000 | 7.5 → 1.1 | worker, 6.9x less | 0.0 → 0.0 | 17 → 17 | 7.3 → 7.7 | 8.9 → 9.1 | 1.0 → 1.0 | 2.2 → 1.3 |
| 10,000 | 8.7 → 3.5 | worker, 2.5x less | 0.0 → 0.0 | 17 → 17 | 7.9 → 7.8 | 8.8 → 11 | 1.0 → 1.0 | 2.3 → 2.7 |

## fanout-one

Many components each select their own row with a cheap selector and one row changes.

| subscribers | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | renders/dispatch | main heap, MB |
|---:|---:|:---|---:|---:|---:|---:|---:|---:|
| 10 | 7.6 → 0.7 | worker, 11x less | 0.0 → 0.0 | 17 → 17 | 7.3 → 7.0 | 8.8 → 8.8 | 1.0 → 1.0 | 2.5 → 1.2 |
| 100 | 8.0 → 0.7 | worker, 12x less | 0.0 → 0.0 | 17 → 17 | 7.6 → 6.9 | 9.3 → 9.0 | 1.0 → 1.0 | 3.4 → 1.5 |
| 500 | 8.0 → 0.8 | worker, 9.5x less | 0.0 → 0.0 | 17 → 17 | 7.7 → 6.9 | 9.1 → 8.7 | 1.0 → 1.0 | 4.3 → 2.6 |
| 2,000 | 6.8 → 0.9 | worker, 7.7x less | 0.0 → 0.0 | 17 → 17 | 5.5 → 3.4 | 8.6 → 8.2 | 1.0 → 1.0 | 7.7 → 5.8 |

## fanout-all

Many components select a value that changes on every dispatch.

| subscribers | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | renders/dispatch | main heap, MB |
|---:|---:|:---|---:|---:|---:|---:|---:|---:|
| 10 | 4.1 → 0.9 | worker, 4.6x less | 0.0 → 0.0 | 17 → 17 | 3.4 → 4.7 | 7.2 → 7.6 | 10 → 10 | 2.2 → 1.3 |
| 100 | 6.2 → 1.4 | worker, 4.3x less | 0.0 → 0.0 | 17 → 17 | 4.9 → 4.6 | 7.6 → 7.6 | 100 → 100 | 2.7 → 1.7 |
| 500 | 6.5 → 2.5 | worker, 2.6x less | 0.0 → 0.0 | 17 → 17 | 5.3 → 5.4 | 6.4 → 8.4 | 500 → 500 | 4.1 → 2.9 |
| 2,000 | 9.5 → 6.3 | worker, 1.5x less | 0.0 → 0.0 | 17 → 17 | 6.6 → 6.6 | 7.7 → 8.1 | 2,000 → 2,000 | 9.5 → 7.1 |
