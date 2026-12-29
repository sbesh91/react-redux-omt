// The math behind the pane. Pure, so it runs in the tests.
export type Mode = "main" | "worker";

export const BUCKET_MS = 100;
export const WINDOW_MS = 30_000;

export interface Bucket {
  /** The bucket's start time in units of BUCKET_MS. */
  index: number;
  /** The longest frame that was on screen in this bucket, in ms. */
  worst: number;
  /** Frames shown, in fractions for frames that span buckets. */
  frames: number;
  /** How much of the bucket was measured, in ms. */
  covered: number;
  dropped: number;
  mode: Mode;
}

/** Spreads a frame over the buckets it was on screen for, and forgets those older than the window. */
export function addFrame(buckets: Bucket[], end: number, ms: number, mode: Mode, dropped: number) {
  const last = Math.floor(end / BUCKET_MS);
  const oldest = last - WINDOW_MS / BUCKET_MS;
  for (let index = Math.max(oldest, Math.floor((end - ms) / BUCKET_MS)); index <= last; index++) {
    const overlap =
      Math.min(end, (index + 1) * BUCKET_MS) - Math.max(end - ms, index * BUCKET_MS);
    if (overlap <= 0) continue;
    let bucket = buckets[buckets.length - 1];
    if (bucket?.index !== index) {
      bucket = { index, worst: 0, frames: 0, covered: 0, dropped: 0, mode };
      buckets.push(bucket);
    }
    bucket.worst = Math.max(bucket.worst, ms);
    bucket.frames += overlap / ms;
    bucket.covered += overlap;
    bucket.mode = mode;
    if (index === last) bucket.dropped += dropped;
  }
  while (buckets[0] && buckets[0].index < oldest) buckets.shift();
}

/** Frames per second over the last `count` buckets, or null when nothing was measured in them. */
export function fpsOf(buckets: Bucket[], count: number, now: number): number | null {
  const from = Math.floor(now / BUCKET_MS) - count;
  let frames = 0;
  let covered = 0;
  for (let i = buckets.length - 1; i >= 0 && buckets[i]!.index >= from; i--) {
    frames += buckets[i]!.frames;
    covered += buckets[i]!.covered;
  }
  return covered ? (frames * 1000) / covered : null;
}

/** Nearest rank, with `p` from 0 to 1. */
export function percentile(values: readonly number[], p: number): number | null {
  const sorted = Float64Array.from(values).sort();
  return sorted[Math.max(0, Math.ceil(p * sorted.length) - 1)] ?? null;
}

/** The display's refresh rate in Hz, from recent frame times and the rate found before. */
export function refreshRate(frames: readonly number[], previous: number | null): number | null {
  if (frames.length < 30) return previous;
  const base = percentile(frames, 0.25)!;
  // Dropped frames take at least two refreshes, so they stay out of the average.
  const single = frames.filter((ms) => ms < base * 1.5);
  const hz = Math.round((1000 * single.length) / single.reduce((sum, ms) => sum + ms, 0));
  if (previous === null || hz > previous * 1.05) return hz;
  // Uneven slow frames mean a busy page. Even ones mean the window moved to a slower display.
  const steady = percentile(frames, 0.95)! < base * 1.2;
  return hz < previous * 0.95 && steady ? hz : previous;
}

export const droppedFrames = (ms: number, hz: number | null) =>
  hz === null ? 0 : Math.max(0, Math.round((ms * hz) / 1000) - 1);

/** How much of the time between `from` and `to` the tasks took, from 0 to 1. */
export function busyShare(tasks: { start: number; ms: number }[], from: number, to: number) {
  let busy = 0;
  for (const { start, ms } of tasks) {
    busy += Math.max(0, Math.min(to, start + ms) - Math.max(from, start));
  }
  return to > from ? Math.min(1, busy / (to - from)) : 0;
}

/** A round step that splits `max` into at most `count` parts. */
export function tickStep(max: number, count: number) {
  const rough = max / count;
  const power = 10 ** Math.floor(Math.log10(rough));
  return power * [1, 2, 5, 10].find((n) => n * power >= rough * 0.999)!;
}
