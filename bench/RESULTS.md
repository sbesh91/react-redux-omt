# Benchmark results

Chrome/159.0.8154.113, Apple M4 Max, 2026-12-28. Median of 3 runs, 20 dispatches each; latency percentiles pool every run.

Every cell reads **main thread store → worker store**. Lower is better. Regenerate with `npm run bench`.

## derive

One item changes and a dashboard selector filters, groups, and sorts the whole store.

| items | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | renders/dispatch | main heap, MB |
|---:|---:|:---|---:|---:|---:|---:|---:|---:|
| 1,000 | 1.4 → 0.6 | worker, 2.4x less | 0.0 → 0.0 | 17 → 17 | 1.0 → 1.2 | 1.8 → 2.4 | 1.0 → 1.0 | 1.4 → 1.2 |
| 10,000 | 6.4 → 0.4 | worker, 15x less | 0.0 → 0.0 | 17 → 17 | 5.9 → 5.5 | 7.1 → 7.4 | 1.0 → 1.0 | 2.2 → 1.2 |
| 50,000 | 19 → 0.4 | worker, 46x less | 0.0 → 0.0 | 17 → 17 | 18 → 20 | 21 → 21 | 1.0 → 1.0 | 5.5 → 1.2 |
| 200,000 | 76 → 0.5 | worker, 145x less | 25 → 0.0 | 83 → 17 | 75 → 75 | 81 → 79 | 1.0 → 1.0 | 19 → 1.2 |

## reduce

An Immer reducer rewrites every item and the UI reads a tiny summary.

| items | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | renders/dispatch | main heap, MB |
|---:|---:|:---|---:|---:|---:|---:|---:|---:|
| 1,000 | 6.5 → 0.4 | worker, 15x less | 0.0 → 0.0 | 17 → 17 | 6.2 → 4.8 | 8.7 → 8.5 | 1.0 → 1.0 | 1.5 → 1.2 |
| 10,000 | 21 → 0.3 | worker, 75x less | 0.0 → 0.0 | 17 → 17 | 21 → 23 | 24 → 24 | 1.0 → 1.0 | 2.7 → 1.2 |
| 50,000 | 104 → 0.5 | worker, 206x less | 53 → 0.0 | 100 → 17 | 103 → 98 | 108 → 101 | 1.0 → 1.0 | 7.9 → 1.2 |

## stream

Updates arrive 60 times a second whether or not the last one finished, each re-running the dashboard selector.

| items | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | renders/dispatch | main heap, MB |
|---:|---:|:---|---:|---:|---:|---:|---:|---:|
| 1,000 | 1.4 → 0.3 | tie | 0.0 → 0.0 | 17 → 17 | 1.8 → 1.7 | 3.1 → 3.7 | 1.0 → 1.0 | 1.4 → 1.2 |
| 10,000 | 5.5 → 0.3 | worker, 22x less | 0.0 → 0.0 | 17 → 17 | 5.8 → 5.5 | 7.5 → 6.4 | 1.0 → 1.0 | 2.2 → 1.2 |
| 50,000 | 18 → 0.2 | worker, 107x less | 0.0 → 0.0 | 17 → 17 | 60 → 34 | 108 → 43 | 1.0 → 1.0 | 5.5 → 1.2 |

## ingest

The main thread parses a JSON response and dispatches all of it into the store.

| items | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | renders/dispatch | main heap, MB |
|---:|---:|:---|---:|---:|---:|---:|---:|---:|
| 1,000 | 3.4 → 1.6 | worker, 2.1x less | 0.0 → 0.0 | 17 → 17 | 2.7 → 3.6 | 3.4 → 4.8 | 1.0 → 1.0 | 1.6 → 1.3 |
| 10,000 | 8.1 → 2.7 | worker, 3.0x less | 0.0 → 0.0 | 17 → 17 | 8.1 → 9.1 | 9.1 → 10 | 1.0 → 1.0 | 3.5 → 2.0 |
| 50,000 | 21 → 8.9 | worker, 2.4x less | 0.0 → 0.0 | 17 → 17 | 20 → 32 | 22 → 35 | 1.0 → 1.0 | 13 → 4.9 |

## payload

A cheap selector returns many rows, so the result itself has to be copied between threads.

| rows returned | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | renders/dispatch | main heap, MB |
|---:|---:|:---|---:|---:|---:|---:|---:|---:|
| 10 | 7.7 → 0.6 | worker, 13x less | 0.0 → 0.0 | 17 → 17 | 7.4 → 7.0 | 8.7 → 8.9 | 1.0 → 1.0 | 2.1 → 1.2 |
| 1,000 | 6.6 → 0.6 | worker, 10x less | 0.0 → 0.0 | 17 → 17 | 6.8 → 3.0 | 8.9 → 5.0 | 1.0 → 1.0 | 2.2 → 1.3 |
| 10,000 | 7.6 → 3.6 | worker, 2.1x less | 0.0 → 0.0 | 17 → 17 | 6.2 → 8.3 | 8.4 → 9.5 | 1.0 → 1.0 | 2.3 → 2.7 |

## fanout-one

Many components each select their own row with a cheap selector and one row changes.

| subscribers | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | renders/dispatch | main heap, MB |
|---:|---:|:---|---:|---:|---:|---:|---:|---:|
| 10 | 7.0 → 0.5 | worker, 13x less | 0.0 → 0.0 | 17 → 17 | 6.7 → 6.1 | 9.0 → 8.6 | 1.0 → 1.0 | 2.5 → 1.2 |
| 100 | 3.8 → 0.6 | worker, 6.6x less | 0.0 → 0.0 | 17 → 17 | 3.4 → 5.3 | 7.4 → 8.5 | 1.0 → 1.0 | 3.4 → 1.5 |
| 500 | 7.7 → 0.6 | worker, 12x less | 0.0 → 0.0 | 17 → 17 | 7.2 → 6.2 | 8.8 → 8.7 | 1.0 → 1.0 | 4.3 → 2.6 |
| 2,000 | 6.8 → 1.1 | worker, 5.9x less | 0.0 → 0.0 | 17 → 17 | 5.7 → 6.2 | 8.6 → 8.9 | 1.0 → 1.0 | 7.7 → 5.8 |

## fanout-all

Many components select a value that changes on every dispatch.

| subscribers | main thread busy, ms/dispatch | less main thread work | blocked, ms/dispatch | worst frame, ms | update latency p50, ms | p95, ms | renders/dispatch | main heap, MB |
|---:|---:|:---|---:|---:|---:|---:|---:|---:|
| 10 | 6.3 → 0.9 | worker, 7.3x less | 0.0 → 0.0 | 17 → 17 | 6.3 → 5.7 | 7.7 → 7.7 | 10 → 10 | 2.2 → 1.3 |
| 100 | 6.5 → 1.3 | worker, 5.0x less | 0.0 → 0.0 | 17 → 17 | 5.9 → 5.8 | 7.9 → 7.4 | 100 → 100 | 2.7 → 1.7 |
| 500 | 6.4 → 2.6 | worker, 2.5x less | 0.0 → 0.0 | 17 → 17 | 5.3 → 5.6 | 6.5 → 6.7 | 500 → 500 | 4.1 → 2.9 |
| 2,000 | 9.6 → 6.7 | worker, 1.4x less | 0.0 → 0.0 | 17 → 17 | 6.2 → 6.8 | 7.5 → 8.1 | 2,000 → 2,000 | 9.5 → 7.1 |
