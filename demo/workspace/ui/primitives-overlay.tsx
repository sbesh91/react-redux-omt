import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { KeyboardEvent, MouseEvent, ReactNode, Ref, SyntheticEvent } from "react";
import { createPortal } from "react-dom";
import { CloseIcon } from "./primitives-toast";

const FIELDS = "input:not([type=hidden]), textarea, [contenteditable=true]";
const FOCUSABLE = `${FIELDS}, button:not(:disabled), a[href], select, [tabindex="0"]`;

const stop = (event: SyntheticEvent) => event.stopPropagation();
/** React events bubble to the React parent, such as a list row that opens when clicked. */
const contained = {
  onClick: stop,
  onDoubleClick: stop,
  onContextMenu: stop,
  onMouseDown: stop,
  onPointerDown: stop,
  // Shortcuts with Cmd or Ctrl work everywhere, so those have to reach the window.
  onKeyDown: (event: KeyboardEvent) => {
    if (!event.metaKey && !event.ctrlKey) event.stopPropagation();
  },
};

/** The latest value, for listeners that are only added once. */
function useLatest<T>(value: T) {
  const ref = useRef(value);
  useLayoutEffect(() => {
    ref.current = value;
  });
  return ref;
}

interface DialogProps {
  title: string;
  onClose(): void;
  children: ReactNode;
  className?: string;
}

export function Dialog({ title, onClose, children, className = "" }: DialogProps) {
  const element = useRef<HTMLDialogElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const close = useLatest(onClose);

  useLayoutEffect(() => {
    const dialog = element.current!;
    const previous = document.activeElement;
    dialog.showModal();
    const target = body.current!.querySelector<HTMLElement>(FIELDS) ?? body.current!.querySelector<HTMLElement>(FOCUSABLE);
    (target ?? dialog).focus();

    const onCancel = (event: Event) => {
      // Cancelling a file picker inside the dialog bubbles up to here.
      if (event.target !== dialog) return;
      event.preventDefault();
      close.current();
    };
    dialog.addEventListener("cancel", onCancel);
    return () => {
      dialog.removeEventListener("cancel", onCancel);
      dialog.close();
      if (previous instanceof HTMLElement) previous.focus({ preventScroll: true });
    };
  }, []);

  // A form may hold a draft, so a stray click outside must not close it.
  const pressed = useRef(false);
  const onBackdrop = (event: MouseEvent) =>
    event.target === element.current && !element.current.querySelector("form, .ui-popover");

  return (
    <dialog
      {...contained}
      ref={element}
      tabIndex={-1}
      aria-label={title}
      className={`ui-dialog ${className}`}
      onPointerDown={(event) => {
        event.stopPropagation();
        pressed.current = onBackdrop(event);
      }}
      onClick={(event) => {
        event.stopPropagation();
        if (pressed.current && onBackdrop(event)) onClose();
      }}
    >
      <div className="ui-dialog-content">
        <header className="ui-dialog-header">
          <h2>{title}</h2>
          <button type="button" className="ui-icon-button" aria-label="Close" title="Close" onClick={onClose}>
            <CloseIcon />
          </button>
        </header>
        <div className="ui-dialog-body" ref={body}>
          {children}
        </div>
      </div>
    </dialog>
  );
}

export interface TriggerProps {
  onClick(event: MouseEvent): void;
  "aria-expanded": boolean;
  "aria-haspopup": "dialog";
  ref: Ref<HTMLButtonElement>;
}

interface PopoverProps {
  trigger(props: TriggerProps): ReactNode;
  children(close: () => void): ReactNode;
  align?: "start" | "end";
}

export function Popover({ trigger, children, align = "start" }: PopoverProps) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  const close = () => {
    // Before the popover goes, so that a dialog opened next knows where to return focus to.
    button.current?.focus({ preventScroll: true });
    setOpen(false);
  };

  return (
    <>
      {trigger({
        ref: button,
        "aria-expanded": open,
        "aria-haspopup": "dialog",
        onClick(event) {
          event.stopPropagation();
          event.preventDefault();
          if (open) close();
          else setOpen(true);
        },
      })}
      {open &&
        button.current &&
        createPortal(
          <Surface button={button.current} align={align} close={close} leave={() => setOpen(false)}>
            {children(close)}
          </Surface>,
          // Everything outside an open dialog is inert, and a nested popover has to count as inside its parent.
          button.current.closest("dialog, .ui-popover") ?? document.body
        )}
    </>
  );
}

const GAP = 4;
const EDGE = 8;

interface SurfaceProps {
  button: HTMLElement;
  align: "start" | "end";
  close(): void;
  /** Closes it without moving focus. */
  leave(): void;
  children: ReactNode;
}

function Surface({ button, align, close, leave, children }: SurfaceProps) {
  const element = useRef<HTMLDivElement>(null);
  const latestClose = useLatest(close);

  useLayoutEffect(() => {
    const popover = element.current!;
    let above: boolean | null = null;

    const place = () => {
      const anchor = button.getBoundingClientRect();
      const spaceAbove = anchor.top - GAP - EDGE;
      const spaceBelow = window.innerHeight - anchor.bottom - GAP - EDGE;
      // Decided once, or it would jump sides while its content is filtered.
      above ??= popover.offsetHeight > spaceBelow && spaceAbove > spaceBelow;

      const left = align === "start" ? anchor.left : anchor.right - popover.offsetWidth;
      const mostLeft = window.innerWidth - popover.offsetWidth - EDGE;
      popover.style.left = `${Math.max(EDGE, Math.min(left, mostLeft))}px`;
      popover.style.top = above ? "auto" : `${anchor.bottom + GAP}px`;
      popover.style.bottom = above ? `${window.innerHeight - anchor.top + GAP}px` : "auto";
      popover.style.maxHeight = `${Math.max(120, above ? spaceAbove : spaceBelow)}px`;
    };
    place();

    const onScroll = (event: Event) => {
      if (!popover.contains(event.target as Node)) place();
    };
    const resized = new ResizeObserver(place);
    resized.observe(popover);
    window.addEventListener("resize", place);
    document.addEventListener("scroll", onScroll, true);
    return () => {
      resized.disconnect();
      window.removeEventListener("resize", place);
      document.removeEventListener("scroll", onScroll, true);
    };
  }, [button, align]);

  useEffect(() => {
    const popover = element.current!;
    if (!popover.contains(document.activeElement)) {
      (popover.querySelector<HTMLElement>(FOCUSABLE) ?? popover).focus({ preventScroll: true });
    }

    const onPointerDown = (event: Event) => {
      const target = event.target as Node;
      if (!popover.contains(target) && !button.contains(target)) latestClose.current();
    };
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key !== "Escape" || event.isComposing || popover.querySelector(".ui-popover")) return;
      // Otherwise the dialog around it would close as well.
      event.preventDefault();
      event.stopPropagation();
      latestClose.current();
    };
    document.addEventListener("pointerdown", onPointerDown, true);
    document.addEventListener("keydown", onKeyDown, true);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown, true);
      document.removeEventListener("keydown", onKeyDown, true);
    };
  }, [button]);

  return (
    <div
      {...contained}
      ref={element}
      role="dialog"
      aria-label={button.getAttribute("aria-label") ?? button.textContent ?? undefined}
      tabIndex={-1}
      className="ui-popover"
      onBlur={(event) => {
        const next = event.relatedTarget;
        if (next && next !== button && !event.currentTarget.contains(next)) leave();
      }}
    >
      {children}
    </div>
  );
}
