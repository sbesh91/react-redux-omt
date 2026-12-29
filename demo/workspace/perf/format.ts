import type { Mode } from "./metrics";

export const MODE_NAMES: Record<Mode, string> = { main: "Main thread", worker: "Worker" };

const number = (value: number, digits = 0) =>
  value.toLocaleString("en-US", { maximumFractionDigits: digits });

export const formatMs = (ms: number) => `${number(ms, ms < 100 ? 1 : 0)} ms`;
export const formatCount = (count: number) => number(count);
export const formatPercent = (share: number) => `${number(share * 100)}%`;
export const formatMb = (bytes: number) => `${number(bytes / 2 ** 20)} MB`;
export const formatSeconds = (ms: number) =>
  ms < 60_000 ? `${number(ms / 1000)} s` : `${number(ms / 60_000, 1)} min`;

/** Undefined means that the browser cannot measure it, and null that there is nothing yet. */
export function show(value: number | null | undefined, format: (value: number) => string) {
  if (value === undefined) return "Not supported";
  return value === null ? "–" : format(value);
}
