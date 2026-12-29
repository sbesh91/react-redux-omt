# Workspace demo modules

A Linear-style issue tracker that runs on `react-redux` or `react-redux-omt`, switchable while it runs, with a pane that shows the performance of each. Types, actions, and selector signatures are in `contract.ts`.

## Rules

- React 18 with `import React from "react"` in every `.tsx` file (classic JSX). TypeScript 4.9, strict. No new dependencies.
- Components read the store only through `useSelect`, and change it only through `dispatch`. A value is `undefined` until the store first replies. When params change, the previous value stays until the new one arrives.
- A text input owns its text in component state, because a worker store answers too late for a controlled input. Editors for one record carry `key={id}`.
- Action payloads carry their times (`now()`) and ids (`newId()`). Reducers and selectors are pure.
- Reducers copy tables by hand. Immer is too slow for 300,000 issues.
- Styles use the variables in `ui/tokens.css`, in a `.css` file next to the component and imported from it. Class names start with the folder name (`list-row`, `issue-title`). Both themes must work.
- Everything works from the keyboard, has an accessible name and a visible focus ring, and respects `prefers-reduced-motion`. The font is 13px with 32px list rows.

## Exports

| Module | Exports |
|---|---|
| `state/seed.ts` | `createSeed(size: number): Seed` |
| `state/reducer.ts` | `workspace(state: WorkspaceState \| undefined, action: AnyAction): WorkspaceState` |
| `state/selectors.ts` | `selectors`: `{ [K in keyof SelectorMap]: WorkerSelector<SelectorMap[K]> }` |
| `runtime/store.ts` | `createStore(report)`, `instrumentedSelectors(report)`, `thunks` (`loadWorkspace(size)`), shared by both threads |
| `runtime/worker.ts` | worker entry |
| `runtime/index.tsx` | the page API, below |
| `perf/PerfPane.tsx` | `PerfPane()` |
| `ui/route.ts` | `Route`, `useRoute()`, `navigate(route, {replace?})`, `href(route)` |
| `ui/primitives.tsx` | shared components, below |
| `ui/shortcuts.ts` | `useShortcut(key, handler, {description, group, enabled?})` |
| `ui/App.tsx` | `App()`: shell, sidebar, command palette, keyboard help |
| `list/IssuesView.tsx` | `IssuesView({ view, onChange, title, header? })`: toolbar, filters, list or board, bulk actions |
| `issue/pickers.tsx` | the property pickers, below |
| `issue/IssuePage.tsx` | `IssuePage({ id })` |
| `issue/CreateIssue.tsx` | `CreateIssue({ defaults, onClose })`, `defaults: Partial<NewIssue>` |
| `pages/index.tsx` | `InboxPage()`, `ProjectsPage({ team })`, `ProjectPage({ id })`, `CyclesPage({ team })`, `CyclePage({ id })`, `InsightsPage({ team })` |
| `main.tsx` | page entry: `start()`, then renders `App` |

### `runtime/index.tsx`

```ts
type Mode = "main" | "worker";
function useSelect<K extends keyof SelectorMap>(name: K, ...params): ReturnType<SelectorMap[K]> | undefined;
function dispatch(action: AnyAction): void;
function newId(): number;              // unique for issues and comments, starts above every seeded id
function start(): void;                // worker mode, 300,000 issues; ?store=main&size=50000 override
function StoreProvider({ children }): JSX.Element;  // remounts children when the store is replaced
function useRuntime(): { mode: Mode; size: number; switching: boolean; syncRate: number };
function setMode(mode: Mode): void;    // keeps every change by replaying it in the new store
function setSize(size: number): void;  // loads a new workspace
function setSyncRate(perSecond: number): void;      // teammates' updates per second, 2 by default

// What the pane reads. Mutable and cheap: the pane polls it.
interface StoreStats {
  reducerMs: number; selectorMs: number;            // totals since start, on whichever thread ran them
  selectorRuns: number; dispatches: number;
  pending: number;                                  // sent but not yet on screen
  skippedSyncs: number;                             // live updates dropped because the store was behind
  slowest: { name: string; ms: number } | null;     // slowest selector or reducer run in the last report
  loadMs: number | null;                            // last load, from request to ready
}
const stats: StoreStats;
function onUpdate(listener: (u: { ms: number; mode: Mode; type: string }) => void): () => void; // dispatch to paint
```

### `ui/route.ts`

```ts
type Route =
  | { page: "issues"; view: ViewSpec }       // every list: a team, my issues, all issues, a saved view
  | { page: "issue"; id: number }
  | { page: "inbox" }
  | { page: "projects" | "insights"; team: number | null }
  | { page: "project" | "cycle"; id: number }
  | { page: "cycles"; team: number };
```

Kept in the URL hash, so back, forward, and links work.

### `ui/primitives.tsx`

```ts
Button({ variant?: "primary" | "ghost" | "danger", size?: "small", icon?: ReactNode, ...button props })
IconButton({ label: string, children: ReactNode, ...button props })            // label is the name and the tooltip
Avatar({ person: Person | null, size?: number })
StatusIcon({ status: number }); PriorityIcon({ priority: number })
LabelChip({ label: Label }); Kbd({ children })
ProgressBar({ progress: Progress, label: string })
Dialog({ title: string, onClose(): void, children, className? })               // modal, traps and restores focus, Escape closes
Popover({ trigger(props: { onClick, "aria-expanded", "aria-haspopup", ref }): ReactNode, children(close: () => void): ReactNode, align?: "start" | "end" })
interface Option<T> { value: T; label: string; icon?: ReactNode; hint?: string }
OptionList<T>({ options: Option<T>[], selected: T[], onSelect(value: T): void, placeholder: string, multiple?: boolean }) // search box and arrow keys, virtual past 100
EmptyState({ title: string, children? })
toast(message: string, action?: { label: string; run(): void }): void
ToastRegion()
formatDate(at: number): string; timeAgo(at: number): string
useDirectory(): { people: Table<Person>; teams: Table<Team>; projects: Table<Project>; labels: Table<Label>; lists: ReturnType<SelectorMap["directory"]> } // empty tables until loaded
```

### `issue/pickers.tsx`

Each opens a `Popover` with an `OptionList`. `ids` are the issues it changes, with one `issuesChanged`. `children` replaces the default trigger content, and `compact` shows only the icon.

```ts
StatusPicker({ ids, value, compact?, children? }); PriorityPicker(same); AssigneePicker(same); LabelsPicker(same);
ProjectPicker(same); CyclePicker({ ...same, team: number }); PointsPicker(same); DueDatePicker(same);
change(ids: number[], changes: IssueChanges): void   // dispatches as ME and shows a toast with Undo for more than one issue
```

`CreateIssue` has no issue yet, so each picker also takes `onChange?(value): void`, which is called in place of `change`.
`openCreateIssue(defaults?: Partial<NewIssue>)` is exported from `ui/route.ts`, and `App` renders the dialog.
