import "./App.css";
import React, { Component, memo, useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { ReactNode } from "react";
import { ME, viewOf } from "../contract";
import type { Favorite, NewIssue, SavedView, ViewSpec } from "../contract";
import { CreateIssue } from "../issue/CreateIssue";
import { IssuePage } from "../issue/IssuePage";
import { FavoriteButton } from "../issue/shared";
import { IssuesView } from "../list/IssuesView";
import { createDefaults } from "../list/logic";
import { CyclePage, CyclesPage, InboxPage, InsightsPage, ProjectPage, ProjectsPage } from "../pages";
import { PerfPane } from "../perf/PerfPane";
import { setMode, useRuntime, useSelect } from "../runtime";
import { CommandPalette, undoLast } from "./CommandPalette";
import { KeyboardHelp } from "./KeyboardHelp";
import { Button, EmptyState, IconButton, ToastRegion, useDirectory } from "./primitives";
import { navigate, openCreateIssue, useCreateIssueRequest, useRoute } from "./route";
import type { Route } from "./route";
import { SaveViewButton } from "./SaveView";
import { useShortcut } from "./shortcuts";
import { findSaved, NavIcon, Sidebar } from "./Sidebar";

/** Rendered inside a StoreProvider, so a new store remounts all of it. */
export function App() {
  return (
    <div className="app">
      <Workspace />
      <PerfPane />
      <ToastRegion />
    </div>
  );
}

function Workspace() {
  const ready = useSelect("status")?.phase === "ready";
  return ready ? <Shell /> : <Loading />;
}

const STORE_NAMES = { main: "main thread", worker: "worker" };

function Loading() {
  const { mode, size, switching } = useRuntime();
  const other = mode === "main" ? "worker" : "main";
  return (
    <main className="app-loading">
      {switching ? (
        <>
          <Spinner />
          <p role="status">
            Loading {size.toLocaleString()} issues into the {STORE_NAMES[mode]} store
          </p>
          <p className="app-loading-note">
            The main thread draws every frame of this animation. When it stops, the page is blocked.
          </p>
        </>
      ) : (
        <EmptyState title={`The ${STORE_NAMES[mode]} store could not load`}>
          <p>The browser console has the details.</p>
          <Button onClick={() => setMode(other)}>Use the {STORE_NAMES[other]} store</Button>
        </EmptyState>
      )}
    </main>
  );
}

/** Not a CSS animation, because those can keep running while the main thread is blocked. */
function Spinner() {
  const arc = useRef<SVGCircleElement>(null);
  const time = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    const started = performance.now();
    let frame = requestAnimationFrame(function draw() {
      const elapsed = performance.now() - started;
      if (!still.matches) arc.current!.style.transform = `rotate(${elapsed * 0.36}deg)`;
      time.current!.textContent = `${(elapsed / 1_000).toFixed(1)}s`;
      frame = requestAnimationFrame(draw);
    });
    return () => cancelAnimationFrame(frame);
  }, []);
  return (
    <div className="app-spinner" aria-hidden="true">
      <svg width="72" height="72" viewBox="0 0 72 72">
        <circle cx="36" cy="36" r="32" />
        <circle ref={arc} cx="36" cy="36" r="32" pathLength="100" strokeDasharray="28 72" />
      </svg>
      <span ref={time}>0.0s</span>
    </div>
  );
}

const wideQuery = matchMedia("(min-width: 900px)");
function subscribeWide(changed: () => void) {
  wideQuery.addEventListener("change", changed);
  return () => wideQuery.removeEventListener("change", changed);
}

// Outside the component, because a new store remounts the shell.
let sidebarHidden = false;

/** On a wide screen the sidebar is a column. On a narrow one it lies over the page until it is used. */
function useSidebar() {
  const wide = useSyncExternalStore(subscribeWide, () => wideQuery.matches);
  const [hidden, setHidden] = useState(sidebarHidden);
  const [overlay, setOverlay] = useState(false);
  const toggle = useCallback(() => {
    if (wideQuery.matches) setHidden((sidebarHidden = !sidebarHidden));
    else setOverlay((open) => !open);
  }, []);
  const open = wide ? !hidden : overlay;

  const before = useRef(open);
  useEffect(() => {
    if (before.current === open) return;
    before.current = open;
    // The button that was used now lies under the sidebar, or is gone.
    if ((open && !wide) || document.activeElement === document.body) {
      document.querySelector<HTMLElement>(".app-sidebar-toggle")?.focus();
    }
  }, [open, wide]);

  return { wide, open, toggle, closeOverlay: useCallback(() => setOverlay(false), []) };
}

const focusPage = () => document.getElementById("main")?.focus({ preventScroll: true });

const Shell = memo(() => {
  const route = useRoute();
  const [dialog, setDialog] = useState<"palette" | "help" | null>(null);
  const request = useCreateIssueRequest();
  const { wide, open, toggle, closeOverlay } = useSidebar();
  const undo = useSelect("sidebar")?.undo;
  const defaults = useIssueDefaults(route);

  const overlay = open && !wide;
  useEffect(() => {
    if (!overlay) return;
    closeOverlay();
    focusPage();
    // Only a new page closes it.
  }, [route]);

  const closeDialog = useCallback(() => setDialog(null), []);
  const showHelp = useCallback(() => setDialog("help"), []);
  const showPalette = useCallback(() => setDialog("palette"), []);

  const newIssue = useRef(() => {});
  newIssue.current = () => openCreateIssue(defaults);
  const createIssue = useCallback(() => newIssue.current(), []);

  const general = { group: "General" };
  // Shortcuts with mod also run while a dialog is open.
  const inDialog = () => !!document.querySelector("dialog[open]");
  useShortcut("mod+k", () => (dialog === "palette" ? closeDialog() : inDialog() || showPalette()), {
    ...general,
    description: "Search and commands",
  });
  useShortcut("/", showPalette, { ...general, description: "Search" });
  useShortcut("c", createIssue, { ...general, description: "New issue" });
  useShortcut("mod+z", () => inDialog() || undoLast(undo), { ...general, description: "Undo" });
  useShortcut("[", toggle, { ...general, description: "Show or hide the sidebar" });
  useShortcut("?", showHelp, { ...general, description: "Keyboard shortcuts" });

  const go = { group: "Go to" };
  useShortcut("g i", () => navigate({ page: "inbox" }), { ...go, description: "Inbox" });
  useShortcut("g m", () => navigate({ page: "issues", view: viewOf({ type: "assigned", id: ME }) }), {
    ...go,
    description: "My issues",
  });
  useShortcut("g a", () => navigate({ page: "issues", view: viewOf({ type: "all" }) }), {
    ...go,
    description: "All issues",
  });
  useShortcut("g p", () => navigate({ page: "projects", team: null }), { ...go, description: "Projects" });

  return (
    <>
      <a
        className="app-skip"
        href="#main"
        onClick={(event) => {
          // The hash holds the route.
          event.preventDefault();
          focusPage();
        }}
      >
        Skip to the page
      </a>
      {open && (
        <div
          className={overlay ? "app-sidebar app-overlay" : "app-sidebar"}
          onKeyDown={(event) => {
            if (!overlay || event.key !== "Escape") return;
            // The page has its own use for it.
            event.stopPropagation();
            toggle();
          }}
          onBlur={(event) => {
            const next = event.relatedTarget;
            if (overlay && next && !event.currentTarget.contains(next)) closeOverlay();
          }}
        >
          <Sidebar onSearch={showPalette} onNewIssue={createIssue} onHelp={showHelp} onHide={toggle} />
        </div>
      )}
      {overlay && <div className="app-backdrop" onClick={toggle} />}
      <div className="app-column">
        {(!open || overlay) && (
          <div className="app-bar">
            <IconButton label="Show sidebar" className="app-sidebar-toggle" onClick={toggle}>
              <NavIcon name="panel" />
            </IconButton>
            <IconButton label="Search" onClick={showPalette}>
              <NavIcon name="search" />
            </IconButton>
            <IconButton label="New issue" onClick={createIssue}>
              <NavIcon name="plus" />
            </IconButton>
          </div>
        )}
        <main id="main" className="app-main" tabIndex={-1}>
          <Page route={route} />
        </main>
      </div>
      {dialog === "palette" && (
        <CommandPalette onClose={closeDialog} onHelp={showHelp} onNewIssue={createIssue} onToggleSidebar={toggle} />
      )}
      {dialog === "help" && <KeyboardHelp onClose={closeDialog} />}
      {request && <CreateIssue defaults={request.defaults} onClose={request.close} />}
    </>
  );
});

/** A new issue belongs to what is on screen. */
function useIssueDefaults(route: Route): Partial<NewIssue> {
  const { projects } = useDirectory();
  const defaults: Partial<NewIssue> =
    route.page === "issues"
      ? createDefaults(route.view, projects)
      : route.page === "project"
      ? { project: route.id, team: projects[route.id]?.team }
      : route.page === "cycle"
      ? { cycle: route.id }
      : "team" in route && route.team !== null
      ? { team: route.team }
      : {};
  const cycle = useSelect("cycle", defaults.cycle ?? -1);
  return cycle && cycle.id === defaults.cycle ? { ...defaults, team: cycle.team } : defaults;
}

const TITLES = {
  inbox: "Inbox",
  projects: "Projects",
  insights: "Insights",
  cycles: "Cycles",
  project: "Project",
  cycle: "Cycle",
  issue: "Issue",
};

function Page({ route }: { route: Route }) {
  const { page } = route;
  useEffect(() => {
    // Lists set their own.
    if (page !== "issues") document.title = `${TITLES[page]} · Workspace`;
  }, [page]);

  return (
    <ErrorBoundary route={route}>
      {/* A list keeps what it shows until the next one arrives. */}
      <Content key={"id" in route ? `${page} ${route.id}` : page} route={route} />
    </ErrorBoundary>
  );
}

function Content({ route }: { route: Route }) {
  switch (route.page) {
    case "issues":
      return <Issues view={route.view} />;
    case "issue":
      return <IssuePage id={route.id} />;
    case "inbox":
      return <InboxPage />;
    case "projects":
      return <ProjectsPage team={route.team} />;
    case "project":
      return <ProjectPage id={route.id} />;
    case "cycles":
      return <CyclesPage team={route.team} />;
    case "cycle":
      return <CyclePage id={route.id} />;
    case "insights":
      return <InsightsPage team={route.team} />;
  }
}

function Issues({ view }: { view: ViewSpec }) {
  const title = useTitle(view);
  const favorite = favoriteOf(view, useSelect("sidebar")?.savedViews);
  useEffect(() => {
    document.title = `${title} · Workspace`;
  }, [title]);
  return (
    <IssuesView
      view={view}
      title={title}
      onChange={(next) => navigate({ page: "issues", view: next }, { replace: next.query !== view.query })}
      header={
        <>
          {favorite && <FavoriteButton {...favorite} />}
          <SaveViewButton view={view} />
        </>
      }
    />
  );
}

function useTitle({ scope }: ViewSpec): string {
  const { people, teams, projects } = useDirectory();
  const cycle = useSelect("cycle", scope.type === "cycle" ? scope.id : -1);
  switch (scope.type) {
    case "all":
      return "All issues";
    case "team":
      return teams[scope.id]?.name ?? "Team";
    case "project":
      return projects[scope.id]?.name ?? "Project";
    case "cycle":
      return cycle?.id === scope.id ? `${teams[cycle.team]?.name ?? "Team"}, ${cycle.name}` : "Cycle";
    case "assigned":
      return scope.id === ME ? "My issues" : `Assigned to ${people[scope.id]?.name ?? "someone"}`;
    case "created":
      return `Created by ${scope.id === ME ? "me" : people[scope.id]?.name ?? "someone"}`;
  }
}

/** The saved view on screen, or else its team or project. Other lists are in the sidebar already. */
function favoriteOf(view: ViewSpec, savedViews?: SavedView[]): Favorite | null {
  const saved = findSaved(view, savedViews);
  if (saved) return { kind: "view", id: saved.id };
  const { scope } = view;
  return scope.type === "team" || scope.type === "project" ? { kind: scope.type, id: scope.id } : null;
}

class ErrorBoundary extends Component<{ route: Route; children: ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null };
  static getDerivedStateFromError = (error: unknown) => ({
    error: error instanceof Error ? error : new Error(String(error)),
  });
  componentDidUpdate(before: { route: Route }) {
    if (this.state.error && before.route !== this.props.route) this.setState({ error: null });
  }
  render() {
    const { error } = this.state;
    if (!error) return this.props.children;
    return (
      <div role="alert">
        <EmptyState title="This page stopped working">
          <p>{error.message}</p>
          <Button onClick={() => this.setState({ error: null })}>Try again</Button>
        </EmptyState>
      </div>
    );
  }
}
