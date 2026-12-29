import React, { useId, useLayoutEffect, useMemo, useRef, useState } from "react";
import type { KeyboardEvent, ReactNode } from "react";

export interface Option<T> {
  value: T;
  label: string;
  icon?: ReactNode;
  hint?: string;
}

interface OptionListProps<T> {
  options: Option<T>[];
  selected: T[];
  onSelect(value: T): void;
  placeholder: string;
  multiple?: boolean;
}

/** These match the heights in primitives.css. */
const ROW = 30;
const VISIBLE = 10;
const ALL_UP_TO = 100;
const OVERSCAN = 5;

export function OptionList<T>({ options, selected, onSelect, placeholder, multiple }: OptionListProps<T>) {
  const id = useId();
  const list = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(() =>
    Math.max(0, options.findIndex(({ value }) => selected.includes(value)))
  );
  const [scrollTop, setScrollTop] = useState(0);

  const shown = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) return options;
    return options.filter(({ label }) => {
      const text = label.toLowerCase();
      return words.every((word) => text.includes(word));
    });
  }, [options, query]);

  const current = Math.min(active, shown.length - 1);
  const windowed = shown.length > ALL_UP_TO;
  const first = windowed ? Math.max(0, Math.min(Math.floor(scrollTop / ROW), shown.length - VISIBLE) - OVERSCAN) : 0;
  const last = windowed ? first + VISIBLE + OVERSCAN * 2 : shown.length;
  const rendered = shown.slice(first, last);

  const reveal = (index: number) => {
    const { scrollTop: top, clientHeight } = list.current!;
    if (index * ROW < top) list.current!.scrollTop = index * ROW;
    else if ((index + 1) * ROW > top + clientHeight) list.current!.scrollTop = (index + 1) * ROW - clientHeight;
  };
  useLayoutEffect(() => reveal(current), []);

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.nativeEvent.isComposing) return;
    const step = { ArrowDown: 1, ArrowUp: -1, PageDown: VISIBLE, PageUp: -VISIBLE }[event.key];
    if (step && shown.length) {
      event.preventDefault();
      const next = current + step;
      const wraps = Math.abs(step) === 1;
      const index = wraps
        ? (next + shown.length) % shown.length
        : Math.max(0, Math.min(next, shown.length - 1));
      setActive(index);
      reveal(index);
    } else if (event.key === "Enter") {
      event.preventDefault();
      const option = shown[current];
      if (option) onSelect(option.value);
    }
  };

  return (
    <div className="ui-options">
      <input
        autoFocus
        className="ui-options-search"
        role="combobox"
        aria-label={placeholder}
        aria-expanded="true"
        aria-autocomplete="list"
        aria-controls={id}
        // The active option may be scrolled out of the rendered window.
        aria-activedescendant={current >= first && current < last ? `${id}-${current}` : undefined}
        placeholder={placeholder}
        autoComplete="off"
        spellCheck={false}
        value={query}
        onChange={(event) => {
          setQuery(event.target.value);
          setActive(0);
          list.current!.scrollTop = 0;
        }}
        onKeyDown={onKeyDown}
      />
      <div
        ref={list}
        id={id}
        role="listbox"
        aria-label={placeholder}
        aria-multiselectable={multiple}
        className="ui-options-list"
        onScroll={(event) => {
          if (windowed) setScrollTop(event.currentTarget.scrollTop);
        }}
        // Keeps focus in the search box.
        onMouseDown={(event) => event.preventDefault()}
      >
        <div role="presentation" style={{ height: shown.length * ROW, paddingTop: first * ROW }}>
          {rendered.map((option, i) => {
            const index = first + i;
            const isSelected = selected.includes(option.value);
            return (
              <div
                key={String(option.value)}
                id={`${id}-${index}`}
                role="option"
                aria-selected={isSelected}
                aria-setsize={shown.length}
                aria-posinset={index + 1}
                className={`ui-option${index === current ? " ui-active" : ""}`}
                onPointerMove={() => index !== current && setActive(index)}
                onClick={() => onSelect(option.value)}
              >
                {multiple && (
                  <span className={`ui-option-box${isSelected ? " ui-checked" : ""}`}>{isSelected && <Check />}</span>
                )}
                {option.icon && (
                  <span className="ui-option-icon" aria-hidden="true">
                    {option.icon}
                  </span>
                )}
                <span className="ui-option-label">{option.label}</span>
                {option.hint && <span className="ui-option-hint">{option.hint}</span>}
                {!multiple && isSelected && <Check />}
              </div>
            );
          })}
        </div>
      </div>
      <div role="status" className="ui-options-none">
        {!shown.length && "No matches"}
      </div>
    </div>
  );
}

const Check = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
    <path d="M2.5 6.5l2.5 2.5 4.5-5.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
