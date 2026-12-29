import { KeyboardEvent, RefObject, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

const PAUSE = 800;

/**
 * Text the component owns while it is edited. It is saved after a pause, on `flush`, and when the
 * component goes away. The stored text shows again once the store has caught up.
 */
export function useOwnedText(stored: string, save: (text: string) => void) {
  const [draft, setDraft] = useState<{ text: string; sent: boolean } | null>(null);
  const latest = useRef(draft);
  const saver = useRef(save);
  saver.current = save;
  const timer = useRef(0);

  const update = useCallback((next: typeof draft) => {
    latest.current = next;
    setDraft(next);
  }, []);
  const flush = useCallback(() => {
    clearTimeout(timer.current);
    const now = latest.current;
    if (!now || now.sent) return;
    update({ text: now.text, sent: true });
    saver.current(now.text);
  }, [update]);
  const set = useCallback(
    (text: string) => {
      update({ text, sent: false });
      clearTimeout(timer.current);
      timer.current = window.setTimeout(flush, PAUSE);
    },
    [update, flush]
  );

  useEffect(() => flush, [flush]);
  useEffect(() => {
    if (draft?.sent && draft.text === stored) update(null);
  }, [draft, stored, update]);

  return { text: draft?.text ?? stored, set, flush };
}

/** Keeps a textarea as tall as its text. */
export function useAutosize(ref: RefObject<HTMLTextAreaElement>, text: string) {
  useLayoutEffect(() => {
    const area = ref.current;
    if (!area) return;
    area.style.height = "auto";
    area.style.height = `${area.scrollHeight}px`;
  }, [ref, text]);
}

export const isSubmit = (e: KeyboardEvent) => e.key === "Enter" && (e.metaKey || e.ctrlKey);
