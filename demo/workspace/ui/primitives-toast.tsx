import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";

interface Toast {
  id: number;
  message: string;
  action?: { label: string; run(): void };
}

const SHOWN_MS = 6_000;
const MOST = 3;

let toasts: Toast[] = [];
let nextId = 0;
const listeners = new Set<() => void>();

function setToasts(next: Toast[]) {
  toasts = next;
  listeners.forEach((listener) => listener());
}

export function toast(message: string, action?: Toast["action"]): void {
  setToasts([...toasts, { id: ++nextId, message, action }].slice(-MOST));
}

const dismiss = (id: number) => setToasts(toasts.filter((other) => other.id !== id));

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}

/** Render it once. It has to be on the page before the first message for screen readers to notice. */
export function ToastRegion() {
  const shown = useSyncExternalStore(subscribe, () => toasts);
  const [paused, setPaused] = useState(false);
  const region = useRef<HTMLDivElement>(null);
  // A dismissed toast can take the pointer or focus with it, without a leave or blur event.
  useEffect(() => {
    if (!region.current!.matches(":hover, :focus-within")) setPaused(false);
  }, [shown]);
  return (
    <div
      ref={region}
      className="ui-toasts"
      role="status"
      aria-atomic="false"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {shown.map((item) => (
        <ToastItem key={item.id} item={item} paused={paused} />
      ))}
    </div>
  );
}

function ToastItem({ item: { id, message, action }, paused }: { item: Toast; paused: boolean }) {
  useEffect(() => {
    if (paused) return;
    const timer = setTimeout(dismiss, SHOWN_MS, id);
    return () => clearTimeout(timer);
  }, [id, paused]);

  return (
    <div className="ui-toast">
      <span className="ui-toast-message">{message}</span>
      {action && (
        <button
          type="button"
          className="ui-button ui-small"
          onClick={() => {
            dismiss(id);
            action.run();
          }}
        >
          {action.label}
        </button>
      )}
      <button type="button" className="ui-icon-button" aria-label="Dismiss" title="Dismiss" onClick={() => dismiss(id)}>
        <CloseIcon />
      </button>
    </div>
  );
}

export const CloseIcon = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
    <path d="M2.5 2.5l7 7M9.5 2.5l-7 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);
