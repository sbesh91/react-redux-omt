import { useEffect, useRef, useSyncExternalStore } from "react";

export interface Shortcut {
  /**
   * `c`, `?`, `escape`, `arrowdown`, `shift+x`, a sequence such as `g i`,
   * or `mod+k`, where mod is Cmd on a Mac and Ctrl elsewhere.
   */
  key: string;
  description: string;
  group: string;
}

interface Entry extends Shortcut {
  /** False if the shortcut is off at the moment. */
  run(event: KeyboardEvent): boolean;
}

export const isMac = /Mac|iPhone|iPad/.test(navigator.platform);

const SEQUENCE_MS = 1_000;
/** While typing, these belong to the text field. */
const EDITING = /^mod\+(shift\+)?[acvxyz]$/;

let entries: Entry[] = [];
let list: Shortcut[] | null = null;
const listeners = new Set<() => void>();
let started: { key: string; at: number } | null = null;

function changeEntries(next: Entry[]) {
  if (!entries.length) window.addEventListener("keydown", onKeyDown);
  entries = next;
  if (!entries.length) window.removeEventListener("keydown", onKeyDown);
  list = null;
  listeners.forEach((listener) => listener());
}

function nameOf(event: KeyboardEvent) {
  const key = event.key === " " ? "space" : event.key.toLowerCase();
  const mod = isMac ? event.metaKey : event.ctrlKey;
  const other = isMac ? event.ctrlKey : event.metaKey;
  // Shift is part of what a symbol such as "?" is, so only letters and named keys say it.
  const shift = event.shiftKey && (key.length > 1 || key !== key.toUpperCase());
  return `${other ? "other+" : ""}${mod ? "mod+" : ""}${event.altKey && !/^[^a-z0-9]$/.test(key) ? "alt+" : ""}${shift ? "shift+" : ""}${key}`;
}

const isTyping = (target: Element | null) =>
  !!target?.closest("textarea, select, input:not([type=checkbox], [type=radio])") ||
  (target instanceof HTMLElement && target.isContentEditable);

function onKeyDown(event: KeyboardEvent) {
  if (event.defaultPrevented || event.isComposing) return;
  if (["Shift", "Control", "Alt", "Meta"].includes(event.key)) return;

  const target = event.target instanceof Element ? event.target : null;
  const name = nameOf(event);
  if (isTyping(target)) {
    if (!name.startsWith("mod+") || EDITING.test(name)) return;
  } else if (!name.startsWith("mod+") && document.querySelector("dialog[open], .ui-popover")) {
    return;
  }
  // These already mean "press" on a focused control.
  if (name === "space" && target?.closest("button, a[href], input, summary")) return;
  if (name === "enter" && target?.closest("button, a[href], summary")) return;

  const before = started && event.timeStamp - started.at < SEQUENCE_MS ? started.key : null;
  started = null;
  if ((before && run(`${before} ${name}`, event)) || run(name, event)) {
    event.preventDefault();
  } else if (entries.some(({ key }) => key.startsWith(`${name} `))) {
    started = { key: name, at: event.timeStamp };
  }
}

/** The newest one wins if several share a key. */
const run = (key: string, event: KeyboardEvent) =>
  [...entries].reverse().some((entry) => entry.key === key && entry.run(event));

export function useShortcut(
  key: string,
  handler: (event: KeyboardEvent) => void,
  { description, group, enabled = true }: { description: string; group: string; enabled?: boolean }
): void {
  const latest = useRef({ handler, enabled });
  useEffect(() => {
    latest.current = { handler, enabled };
  });
  useEffect(() => {
    const entry: Entry = {
      key: key.toLowerCase(),
      description,
      group,
      run(event) {
        if (latest.current.enabled) latest.current.handler(event);
        return latest.current.enabled;
      },
    };
    changeEntries([...entries, entry]);
    return () => changeEntries(entries.filter((other) => other !== entry));
  }, [key, description, group]);
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}

const getList = () =>
  (list ??= [...new Map(entries.map((entry) => [`${entry.group} ${entry.key}`, entry])).values()].map(
    ({ key, description, group }) => ({ key, description, group })
  ));

/** Every shortcut on the current page, for the keyboard help. */
export const useShortcutList = (): Shortcut[] => useSyncExternalStore(subscribe, getList);

const NAMES: Record<string, string> = {
  mod: isMac ? "⌘" : "Ctrl",
  shift: isMac ? "⇧" : "Shift",
  alt: isMac ? "⌥" : "Alt",
  enter: "↵",
  escape: "Esc",
  arrowup: "↑",
  arrowdown: "↓",
  arrowleft: "←",
  arrowright: "→",
  backspace: "⌫",
  delete: "Del",
  space: "Space",
};

/** What is printed on the keys: one text per step of a sequence. */
export const keyLabels = (key: string): string[] =>
  key.split(" ").map((step) =>
    step
      .split(/\+(?=.)/)
      .map((part) => NAMES[part.toLowerCase()] ?? (part.length === 1 ? part.toUpperCase() : part))
      .join(isMac ? "" : "+")
  );
