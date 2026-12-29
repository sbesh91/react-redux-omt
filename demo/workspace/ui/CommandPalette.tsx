import "./CommandPalette.css";
import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import type { KeyboardEvent, ReactNode } from "react";
import { ME, STATUSES, undone, viewOf } from "../contract";
import { change } from "../issue/pickers";
import { dispatch, setMode, stats, useRuntime, useSelect } from "../runtime";
import { best, matches, split, wordsOf } from "./match";
import { Avatar, Dialog, Kbd, StatusIcon, toast, useDirectory } from "./primitives";
import { navigate, useRoute } from "./route";
import type { Route } from "./route";
import { NavIcon, toggleTheme } from "./Sidebar";

/** `label` is what the sidebar selector says undo would revert. */
export function undoLast(label: string | null | undefined) {
  // The label can be behind while changes are on their way to the store.
  if (!label && !stats.pending) return toast("Nothing to undo");
  dispatch(undone());
  toast(label ? `Undid: ${label}` : "Undid the last change");
}

interface Item {
  id: string;
  group: string;
  label: string;
  hint?: string;
  icon?: ReactNode;
  shortcut?: string;
  run(): void;
}

const Highlight = ({ text, words }: { text: string; words: string[] }) => (
  <>{split(text, words).map((part, i) => (i % 2 ? <mark key={i}>{part}</mark> : part))}</>
);

interface CommandPaletteProps {
  onClose(): void;
  onHelp(): void;
  onNewIssue(): void;
  onToggleSidebar(): void;
}

export function CommandPalette({ onClose, onHelp, onNewIssue, onToggleSidebar }: CommandPaletteProps) {
  const id = useId();
  const list = useRef<HTMLDivElement>(null);
  const [input, setInput] = useState("");
  const [active, setActive] = useState(0);
  const query = input.trim();
  const words = wordsOf(query);

  const route = useRoute();
  const issueId = route.page === "issue" ? route.id : -1;
  const issue = useSelect("issueRow", issueId);
  const found = useSelect("search", query, 12);
  const sidebar = useSelect("sidebar");
  const { lists } = useDirectory();
  const { mode } = useRuntime();

  const commands = useMemo(() => {
    const items: Item[] = [];
    if (issue && issue.id === issueId) {
      const group = issue.key;
      STATUSES.forEach((name, status) => {
        if (status === issue.status) return;
        items.push({
          id: `status-${status}`,
          group,
          label: `Set status to ${name}`,
          icon: <StatusIcon status={status} />,
          run: () => change([issueId], { status }),
        });
      });
      if (issue.assignee !== ME) {
        items.push({
          id: "assign-me",
          group,
          label: "Assign to me",
          icon: <Avatar person={lists.people[ME] ?? null} size={16} />,
          run: () => change([issueId], { assignee: ME }),
        });
      }
      if (issue.assignee !== null) {
        items.push({
          id: "unassign",
          group,
          label: "Remove assignee",
          icon: <Avatar person={null} size={16} />,
          run: () => change([issueId], { assignee: null }),
        });
      }
    }

    const other = mode === "main" ? "worker" : "main";
    const action = (item: Omit<Item, "group">) => items.push({ group: "Actions", ...item });
    action({ id: "new", label: "New issue", icon: <NavIcon name="plus" />, shortcut: "c", run: onNewIssue });
    action({
      id: "store",
      label: other === "worker" ? "Switch to the worker store" : "Switch to the main thread store",
      icon: <NavIcon name="store" />,
      run: () => setMode(other),
    });
    if (sidebar?.undo) {
      action({
        id: "undo",
        label: `Undo: ${sidebar.undo}`,
        icon: <NavIcon name="undo" />,
        shortcut: "mod+z",
        run: () => undoLast(sidebar.undo),
      });
    }
    action({ id: "theme", label: "Toggle light or dark theme", icon: <NavIcon name="theme" />, run: toggleTheme });
    action({ id: "sidebar", label: "Toggle sidebar", icon: <NavIcon name="panel" />, shortcut: "[", run: onToggleSidebar });
    action({ id: "help", label: "Keyboard shortcuts", icon: <NavIcon name="keyboard" />, shortcut: "?", run: onHelp });

    const go = (label: string, icon: ReactNode, to: Route, shortcut?: string, key = label) =>
      items.push({ id: `go-${key}`, group: "Go to", label, icon, shortcut, run: () => navigate(to) });
    go("Inbox", <NavIcon name="inbox" />, { page: "inbox" }, "g i");
    go("My issues", <NavIcon name="person" />, { page: "issues", view: viewOf({ type: "assigned", id: ME }) }, "g m");
    go("Created by me", <NavIcon name="pencil" />, { page: "issues", view: viewOf({ type: "created", id: ME }) });
    go("All issues", <NavIcon name="issues" />, { page: "issues", view: viewOf({ type: "all" }) }, "g a");
    go("Projects", <NavIcon name="projects" />, { page: "projects", team: null }, "g p");
    go("Insights", <NavIcon name="insights" />, { page: "insights", team: null });
    for (const { id, name, view } of sidebar?.savedViews ?? []) {
      go(name, <NavIcon name="view" />, { page: "issues", view }, undefined, id);
    }
    return items;
  }, [issue, issueId, lists, mode, sidebar, onHelp, onNewIssue, onToggleSidebar]);

  const items = commands.filter(({ label }) => matches(label, words));
  if (query) {
    if (issue && issue.id === issueId) {
      const assign = best(lists.people, query, ({ name }) => `Assign to ${name}`, 6).filter(
        (person) => person.id !== issue.assignee
      );
      // Next to the other commands for this issue.
      const at = items.filter(({ group }) => group === issue.key).length;
      items.splice(
        at,
        0,
        ...assign.map((person) => ({
          id: `assign-${person.id}`,
          group: issue.key,
          label: `Assign to ${person.name}`,
          icon: <Avatar person={person} size={16} />,
          run: () => change([issueId], { assignee: person.id }),
        }))
      );
    }
    for (const team of best(lists.teams, query, ({ key, name }) => `${key} ${name}`, 6)) {
      items.push({
        id: `team-${team.id}`,
        group: "Teams",
        label: team.name,
        hint: team.key,
        icon: <span className="palette-dot" style={{ background: team.color }} />,
        run: () => navigate({ page: "issues", view: viewOf({ type: "team", id: team.id }) }),
      });
    }
    for (const project of best(lists.projects, query, ({ name }) => name, 6)) {
      items.push({
        id: `project-${project.id}`,
        group: "Projects",
        label: project.name,
        hint: lists.teams.find(({ id }) => id === project.team)?.name,
        icon: <span className="palette-dot" style={{ background: project.color }} />,
        run: () => navigate({ page: "project", id: project.id }),
      });
    }
    for (const ref of found ?? []) {
      // The results of the last query stay until the new ones arrive, and Enter must not open one.
      if (!matches(`${ref.key} ${ref.title}`, words)) continue;
      items.push({
        id: `issue-${ref.id}`,
        group: "Issues",
        label: ref.title,
        hint: ref.key,
        icon: <StatusIcon status={ref.status} />,
        run: () => navigate({ page: "issue", id: ref.id }),
      });
    }
  }

  const current = Math.min(active, items.length - 1);
  useEffect(() => {
    list.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: "nearest" });
  }, [current]);

  const choose = (item: Item) => {
    // First, so that focus is back on the page before the command opens a dialog.
    onClose();
    item.run();
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.nativeEvent.isComposing) return;
    const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
    if (step && items.length) {
      event.preventDefault();
      setActive((current + step + items.length) % items.length);
    } else if (event.key === "Enter") {
      event.preventDefault();
      const item = items[current];
      if (item) choose(item);
    }
  };

  const groups = [...new Set(items.map(({ group }) => group))];
  return (
    <Dialog title="Search and commands" onClose={onClose} className="palette">
      <div className="palette-field">
        <NavIcon name="search" />
        <input
          role="combobox"
          aria-label="Search issues and commands"
          aria-expanded="true"
          aria-autocomplete="list"
          aria-controls={id}
          aria-activedescendant={items[current] && `${id}-${items[current]!.id}`}
          placeholder="Search issues, teams, projects, and commands"
          autoComplete="off"
          spellCheck={false}
          value={input}
          onChange={(event) => {
            setInput(event.target.value);
            setActive(0);
          }}
          onKeyDown={onKeyDown}
        />
        <Kbd>escape</Kbd>
      </div>
      <div
        ref={list}
        id={id}
        role="listbox"
        aria-label="Results"
        className="palette-list"
        // Keeps focus in the search box.
        onMouseDown={(event) => event.preventDefault()}
      >
        {groups.map((group) => (
          <div key={group} role="group" aria-label={group}>
            <div className="palette-group" aria-hidden="true">
              {group}
            </div>
            {items.map((item, index) =>
              item.group !== group ? null : (
                <div
                  key={item.id}
                  id={`${id}-${item.id}`}
                  role="option"
                  aria-selected={index === current}
                  className="palette-item"
                  onPointerMove={() => index !== current && setActive(index)}
                  onClick={() => choose(item)}
                >
                  <span className="palette-icon" aria-hidden="true">
                    {item.icon}
                  </span>
                  <span className="palette-label">
                    <Highlight text={item.label} words={words} />
                  </span>
                  {item.hint && (
                    <span className="palette-hint">
                      <Highlight text={item.hint} words={words} />
                    </span>
                  )}
                  {item.shortcut && <Kbd>{item.shortcut}</Kbd>}
                </div>
              )
            )}
          </div>
        ))}
      </div>
      <div role="status" className="palette-none">
        {!items.length && "No matches"}
      </div>
    </Dialog>
  );
}
