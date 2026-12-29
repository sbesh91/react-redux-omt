import "./Sidebar.css";
import React, { memo, useState } from "react";
import type { ReactNode } from "react";
import { favoriteToggled, ME, viewDeleted, viewOf, viewSaved } from "../contract";
import type { Favorite, SavedView, Team, ViewSpec } from "../contract";
import { dispatch, useRuntime, useSelect } from "../runtime";
import { Avatar, IconButton, Kbd, toast, useDirectory } from "./primitives";
import { href, useRoute } from "./route";
import type { Route } from "./route";

const PATHS = {
  inbox: "M2 9l2-6h8l2 6v4H2zM2 9h3.5l1 2h3l1-2H14",
  person: "M8 8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM3 13.5a5 5 0 0 1 10 0",
  pencil: "M3 13l.7-3 6.8-6.8 2.3 2.3L6 12.3z",
  issues: "M2.5 4h11M2.5 8h11M2.5 12h11",
  board: "M3 3h3.5v10H3zM9.5 3H13v6H9.5z",
  cycle: "M13 8a5 5 0 1 1-1.5-3.5M13 2.5v3h-3",
  projects: "M8 2l6 3-6 3-6-3zM2 8l6 3 6-3M2 11l6 3 6-3",
  insights: "M3 13V8M8 13V3M13 13V6",
  view: "M2.5 3.5h11l-4 5v4l-3 1v-5z",
  search: "M7 12A5 5 0 1 0 7 2a5 5 0 0 0 0 10zM10.5 10.5L14 14",
  plus: "M8 3v10M3 8h10",
  chevron: "M6 4l4 4-4 4",
  panel: "M2 3h12v10H2zM6 3v10",
  theme: "M8 14A6 6 0 1 0 8 2a6 6 0 0 0 0 12zM8 2v12M8 5h5M8 8h6M8 11h5",
  trash: "M3 4.5h10M6.5 4.5v-2h3v2M4.5 4.5l.5 9h6l.5-9",
  undo: "M6 3L3 6l3 3M3 6h7a3.5 3.5 0 0 1 0 7H6",
  store: "M3 3.5h10v3.5H3zM3 9h10v3.5H3z",
  keyboard: "M1.5 4h13v8h-13zM4 6.5h.1M6.7 6.5h.1M9.3 6.5h.1M12 6.5h.1M5 9.5h6",
  star: "M8 2l1.8 3.8 4.2.5-3.1 2.9.8 4.1L8 11.3l-3.7 2 .8-4.1L2 6.3l4.2-.5z",
};

export const NavIcon = ({ name, filled }: { name: keyof typeof PATHS; filled?: boolean }) => (
  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
    <path
      d={PATHS[name]}
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/** index.html sets the first theme, before the first paint. */
export function toggleTheme() {
  const { dataset } = document.documentElement;
  dataset.theme = dataset.theme === "dark" ? "light" : "dark";
  try {
    localStorage.setItem("workspace-theme", dataset.theme);
  } catch {
    // Without storage the theme lasts until the page closes.
  }
}

const viewHref = (view: ViewSpec) => href({ page: "issues", view: { ...view, collapsed: [] } });

/** The saved view that shows the same issues in the same way. */
export const findSaved = (view: ViewSpec, savedViews: SavedView[] = []) =>
  savedViews.find((saved) => viewHref(saved.view) === viewHref(view));

/** Names the link in the sidebar that the page belongs to. */
function linkOf(route: Route, savedViews?: SavedView[]): string {
  switch (route.page) {
    case "issues": {
      const saved = findSaved(route.view, savedViews);
      if (saved) return `view:${saved.id}`;
      const { scope, layout } = route.view;
      if (scope.type === "all") return "all";
      if (scope.type === "team") return `team:${scope.id}:${layout}`;
      if (scope.type === "project") return `project:${scope.id}`;
      return scope.id === ME ? scope.type : "";
    }
    case "issue":
    case "project":
    case "cycle":
      return `${route.page}:${route.id}`;
    case "cycles":
      return `team:${route.team}:cycles`;
    case "projects":
      return route.team === null ? "projects" : `team:${route.team}:projects`;
    default:
      return route.page;
  }
}

const viewRoute = (...params: Parameters<typeof viewOf>): Route => ({ page: "issues", view: viewOf(...params) });
const ASSIGNED = viewRoute({ type: "assigned", id: ME });
const CREATED = viewRoute({ type: "created", id: ME });
const ALL = viewRoute({ type: "all" });
const teamPages = (id: number) =>
  [
    { key: "list", icon: "issues", label: "Issues", to: viewRoute({ type: "team", id }) },
    { key: "board", icon: "board", label: "Board", to: viewRoute({ type: "team", id }, { layout: "board" }) },
    { key: "cycles", icon: "cycle", label: "Cycles", to: { page: "cycles", team: id } },
    { key: "projects", icon: "projects", label: "Projects", to: { page: "projects", team: id } },
  ] as const;

/** Where a favorite or saved view leads, and the link it counts as. */
function favoriteTarget({ kind, id }: Favorite, savedViews: SavedView[]): { to: Route; link: string } | null {
  if (kind === "team") {
    return { to: viewRoute({ type: "team", id: Number(id) }), link: `team:${id}:list` };
  }
  if (kind === "view") {
    const saved = savedViews.find((view) => view.id === id);
    return saved ? { to: { page: "issues", view: saved.view }, link: `view:${id}` } : null;
  }
  return { to: { page: kind, id: Number(id) }, link: `${kind}:${id}` };
}
const FAVORITE_ICONS = { team: "issues", project: "projects", view: "view", issue: "pencil" } as const;

function deleteView(view: SavedView, favorite: boolean) {
  dispatch(viewDeleted(view.id));
  toast(`Deleted view "${view.name}"`, {
    label: "Undo",
    run() {
      dispatch(viewSaved(view));
      if (favorite) dispatch(favoriteToggled({ kind: "view", id: view.id }));
    },
  });
}

interface NavLinkProps {
  to: Route;
  current: boolean;
  icon: ReactNode;
  children: ReactNode;
  count?: number;
  /** What the count counts, for screen readers. */
  unit?: string;
  action?: ReactNode;
}

const NavLink = ({ to, current, icon, children, count, unit, action }: NavLinkProps) => (
  <li className="sidebar-row">
    <a className="sidebar-link" href={href(to)} aria-current={current ? "page" : undefined}>
      {icon}
      <span className="sidebar-name">{children}</span>
      {!!count && <Count unit={unit}>{count}</Count>}
    </a>
    {action}
  </li>
);

const Count = ({ children, unit }: { children: number; unit?: string }) => (
  <span className="sidebar-count">
    {children.toLocaleString()}
    <span className="app-hidden"> {unit}</span>
  </span>
);

// Outside the component, because a new store remounts the sidebar.
let expandedTeams: ReadonlySet<number> = new Set([0]);

interface TeamItemProps {
  team: Team;
  open: number;
  expanded: boolean;
  /** Which of its pages is on screen, if any. */
  page: string | undefined;
  onToggle(id: number): void;
}

const TeamItem = memo(({ team, open, expanded, page, onToggle }: TeamItemProps) => (
  <li>
    <div className="sidebar-row sidebar-team">
      <button
        type="button"
        className="sidebar-toggle"
        aria-expanded={expanded}
        aria-label={`${team.name} pages`}
        onClick={() => onToggle(team.id)}
      >
        <NavIcon name="chevron" />
      </button>
      <a
        className="sidebar-link"
        href={href(viewRoute({ type: "team", id: team.id }))}
        aria-current={page && !expanded ? "page" : undefined}
      >
        <span className="sidebar-dot" style={{ background: team.color }} />
        <span className="sidebar-name">{team.name}</span>
        <Count unit="open">{open}</Count>
      </a>
    </div>
    {expanded && (
      <ul className="sidebar-pages" aria-label={team.name}>
        {teamPages(team.id).map(({ key, icon, label, to }) => (
          <NavLink key={key} to={to} current={page === key} icon={<NavIcon name={icon} />}>
            {label}
          </NavLink>
        ))}
      </ul>
    )}
  </li>
));

interface SidebarProps {
  onSearch(): void;
  onNewIssue(): void;
  onHelp(): void;
  onHide(): void;
}

export function Sidebar({ onSearch, onNewIssue, onHelp, onHide }: SidebarProps) {
  const data = useSelect("sidebar");
  const { people, lists } = useDirectory();
  const { size } = useRuntime();
  const savedViews = data?.savedViews ?? [];
  const favorites = data?.favorites ?? [];
  const link = linkOf(useRoute(), savedViews);

  const [expanded, setExpanded] = useState(expandedTeams);
  const [toggle] = useState(() => (id: number) => {
    const next = new Set(expandedTeams);
    if (!next.delete(id)) next.add(id);
    setExpanded((expandedTeams = next));
  });

  return (
    <div className="sidebar">
      <header className="sidebar-header">
        <Avatar person={people[ME] ?? null} size={24} />
        <div className="sidebar-workspace">
          <strong>Workspace</strong>
          <span>{size.toLocaleString()} issues</span>
        </div>
        <IconButton label="Hide sidebar" className="app-sidebar-toggle" onClick={onHide}>
          <NavIcon name="panel" />
        </IconButton>
      </header>
      <div className="sidebar-actions">
        <button type="button" className="sidebar-search" onClick={onSearch}>
          <NavIcon name="search" />
          <span className="sidebar-name">Search</span>
          <Kbd>mod+k</Kbd>
        </button>
        <IconButton label="New issue" className="sidebar-new" onClick={onNewIssue}>
          <NavIcon name="plus" />
        </IconButton>
      </div>

      <nav className="sidebar-nav" aria-label="Workspace">
        <ul>
          <NavLink to={{ page: "inbox" }} current={link === "inbox"} icon={<NavIcon name="inbox" />} count={data?.unread} unit="unread">
            Inbox
          </NavLink>
          <NavLink to={ASSIGNED} current={link === "assigned"} icon={<NavIcon name="person" />} count={data?.assigned} unit="open">
            My issues
          </NavLink>
          <NavLink to={CREATED} current={link === "created"} icon={<NavIcon name="pencil" />}>
            Created by me
          </NavLink>
          <NavLink to={ALL} current={link === "all"} icon={<NavIcon name="issues" />}>
            All issues
          </NavLink>
          <NavLink to={{ page: "projects", team: null }} current={link === "projects"} icon={<NavIcon name="projects" />}>
            Projects
          </NavLink>
          <NavLink to={{ page: "insights", team: null }} current={link === "insights"} icon={<NavIcon name="insights" />}>
            Insights
          </NavLink>
        </ul>

        {favorites.length > 0 && (
          <section aria-labelledby="sidebar-favorites">
            <h2 id="sidebar-favorites">Favorites</h2>
            <ul>
              {favorites.map(({ name, ...favorite }) => {
                const target = favoriteTarget(favorite, savedViews);
                return (
                  target && (
                    <NavLink
                      key={`${favorite.kind}:${favorite.id}`}
                      to={target.to}
                      current={link === target.link}
                      icon={<NavIcon name={FAVORITE_ICONS[favorite.kind]} />}
                      action={
                        <IconButton
                          label={`Remove ${name} from favorites`}
                          className="sidebar-action"
                          onClick={() => dispatch(favoriteToggled(favorite))}
                        >
                          <NavIcon name="star" filled />
                        </IconButton>
                      }
                    >
                      {name}
                    </NavLink>
                  )
                );
              })}
            </ul>
          </section>
        )}

        {savedViews.length > 0 && (
          <section aria-labelledby="sidebar-views">
            <h2 id="sidebar-views">Saved views</h2>
            <ul>
              {savedViews.map((saved) => (
                <NavLink
                  key={saved.id}
                  to={{ page: "issues", view: saved.view }}
                  current={link === `view:${saved.id}`}
                  icon={<NavIcon name="view" />}
                  action={
                    <IconButton
                      label={`Delete view ${saved.name}`}
                      className="sidebar-action"
                      onClick={() =>
                        deleteView(saved, favorites.some(({ kind, id }) => kind === "view" && id === saved.id))
                      }
                    >
                      <NavIcon name="trash" />
                    </IconButton>
                  }
                >
                  {saved.name}
                </NavLink>
              ))}
            </ul>
          </section>
        )}

        <section aria-labelledby="sidebar-teams">
          <h2 id="sidebar-teams">Teams</h2>
          <ul>
            {lists.teams.map((team) => (
              <TeamItem
                key={team.id}
                team={team}
                open={data?.open[team.id] ?? 0}
                expanded={expanded.has(team.id)}
                page={link.startsWith(`team:${team.id}:`) ? link.split(":")[2] : undefined}
                onToggle={toggle}
              />
            ))}
          </ul>
        </section>
      </nav>

      <footer className="sidebar-footer">
        <button type="button" className="sidebar-help" onClick={onHelp}>
          Keyboard shortcuts <Kbd>?</Kbd>
        </button>
        <IconButton label="Toggle light or dark theme" onClick={toggleTheme}>
          <NavIcon name="theme" />
        </IconButton>
      </footer>
    </div>
  );
}
