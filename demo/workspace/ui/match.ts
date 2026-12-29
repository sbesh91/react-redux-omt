export const wordsOf = (query: string) => query.toLowerCase().split(/\s+/).filter(Boolean);

export function matches(text: string, words: string[]) {
  const lower = text.toLowerCase();
  return words.every((word) => lower.includes(word));
}

/** The first matches, with those whose name starts with the query before the others. */
export function best<T extends { name: string }>(from: T[], query: string, textOf: (item: T) => string, limit: number) {
  const words = wordsOf(query);
  const starts = (item: T) => Number(item.name.toLowerCase().startsWith(query.toLowerCase()));
  return from
    .filter((item) => matches(textOf(item), words))
    .sort((a, b) => starts(b) - starts(a))
    .slice(0, limit);
}

/** The text in pieces. Those at odd positions match a word. */
export function split(text: string, words: string[]) {
  if (!words.length) return [text];
  const longestFirst = [...words].sort((a, b) => b.length - a.length);
  const escaped = longestFirst.map((word) => word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  return text.split(new RegExp(`(${escaped.join("|")})`, "gi"));
}
