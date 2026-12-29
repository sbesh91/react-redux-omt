import React, { KeyboardEvent, useId, useState } from "react";
import { IssueRef } from "../contract";
import { useSelect } from "../runtime";
import { matches, wordsOf } from "../ui/match";
import { StatusIcon } from "../ui/primitives";

/** Finds an issue in the store as you type, for the content of a popover. */
export function IssueSearch(props: { exclude: number[]; onPick(issue: IssueRef): void }) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const list = useId();
  const found = useSelect("search", query, 12);
  const words = wordsOf(query);
  // The results of the last query stay until the new ones arrive, and Enter must not pick one.
  const options = (found ?? [])
    .filter(({ id, key, title }) => !props.exclude.includes(id) && matches(`${key} ${title}`, words))
    .slice(0, 8);
  const current = Math.min(active, options.length - 1);

  const onKeyDown = (e: KeyboardEvent) => {
    const step = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
    if (step && options.length) {
      e.preventDefault();
      setActive((current + step + options.length) % options.length);
    }
    if (e.key === "Enter" && options[current]) {
      e.preventDefault();
      props.onPick(options[current]!);
    }
  };

  return (
    <div className="issue-search">
      <input
        role="combobox"
        aria-label="Search issues"
        aria-expanded={options.length > 0}
        aria-controls={list}
        aria-activedescendant={options[current] && `${list}-${options[current]!.id}`}
        placeholder="Search by title or identifier..."
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setActive(0);
        }}
        onKeyDown={onKeyDown}
      />
      <ul id={list} role="listbox" aria-label="Issues">
        {options.map((issue, i) => (
          <li
            key={issue.id}
            id={`${list}-${issue.id}`}
            role="option"
            aria-selected={i === current}
            onPointerMove={() => setActive(i)}
            onClick={() => props.onPick(issue)}
          >
            <StatusIcon status={issue.status} />
            <span className="issue-key">{issue.key}</span>
            <span className="issue-link-title">{issue.title}</span>
          </li>
        ))}
      </ul>
      {!options.length && (
        <p className="issue-note">{query.trim() ? "No matching issues" : "Type to search"}</p>
      )}
    </div>
  );
}
