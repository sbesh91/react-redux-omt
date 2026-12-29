// The workspace both stores hold. Also imported by run.mjs, which serves it as JSON,
// so this file can only use TypeScript that Node can strip.
export const STATUSES = [
  "In review",
  "In progress",
  "Todo",
  "Backlog",
  "Done",
  "Canceled",
];
export const DONE = 4;
export const isOpen = (issue: Issue) => issue.status < DONE;

const PEOPLE = 1_000;
export const TEAMS = 40;
const PROJECTS_PER_TEAM = 30;
const CYCLES_PER_TEAM = 78;
const LABELS = 150;
const COMMENTS_PER_ISSUE = 2;
const DAY = 86_400_000;
const START = Date.UTC(2024, 0, 1);
/** Three years after the first issue. */
export const NOW = START + CYCLES_PER_TEAM * 14 * DAY;

const VERBS = ["Fix", "Add", "Investigate", "Remove", "Speed up", "Redesign", "Document", "Test"];
const AREAS = ["checkout", "login", "search", "billing", "notifications", "onboarding", "import", "settings", "charts", "permissions"];
const DETAILS = ["timeout on Android", "error on slow networks", "layout on small screens", "retries", "for large accounts", "flaky test", "keyboard shortcuts", "audit log", "empty state", "memory use"];
const REPLIES = ["I can reproduce this on the latest build.", "Looking into it now, should have a fix up today.", "Can we split this into two issues?", "This also affects enterprise accounts.", "Merged, will go out with the next release.", "Added a test that covers this case."];

interface Named {
  id: number;
  name: string;
}
export type Label = Named;
export type Team = Named;
export interface Person extends Named {
  team: number;
}
export interface Project extends Named {
  team: number;
  lead: number;
}
export interface Cycle extends Named {
  team: number;
  start: number;
  end: number;
}
export interface Issue {
  id: number;
  title: string;
  team: number;
  status: number;
  /** 1 is urgent, 4 is low. */
  priority: number;
  points: number;
  creator: number;
  assignee: number | null;
  project: number | null;
  cycle: number | null;
  labels: number[];
  parent: number | null;
  blockedBy: number | null;
  createdAt: number;
  updatedAt: number;
}
export interface Comment {
  id: number;
  issue: number;
  author: number;
  body: string;
  createdAt: number;
}

/** Mulberry32: small, and gives the same workspace on every run. */
function generator(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 2 ** 32;
  };
}

const list = <T>(length: number, create: (id: number) => T) =>
  Array.from({ length }, (_, id) => create(id));

export function createWorkspace(issueCount: number) {
  const random = generator(1);
  const below = (n: number) => Math.floor(random() * n);
  const pick = <T>(from: T[]) => from[below(from.length)]!;
  const chance = (p: number) => random() < p;
  // The first team gets about five times the people and issues of the last.
  const someTeam = () => Math.floor(TEAMS * random() ** 1.5);

  const teams: Team[] = list(TEAMS, (id) => ({ id, name: `Team ${id}` }));
  // The first people fill every team once, so none is empty.
  const people: Person[] = list(PEOPLE, (id) => ({
    id,
    name: `Person ${id}`,
    team: id < TEAMS ? id : someTeam(),
  }));
  const members = teams.map(({ id }) => people.filter((p) => p.team === id));
  const projects: Project[] = list(TEAMS * PROJECTS_PER_TEAM, (id) => {
    const team = Math.floor(id / PROJECTS_PER_TEAM);
    return { id, name: `Project ${id}`, team, lead: pick(members[team]!).id };
  });
  const cycles: Cycle[] = list(TEAMS * CYCLES_PER_TEAM, (id) => {
    const number = id % CYCLES_PER_TEAM;
    const start = START + number * 14 * DAY;
    return {
      id,
      name: `Cycle ${number + 1}`,
      team: Math.floor(id / CYCLES_PER_TEAM),
      start,
      end: start + 14 * DAY,
    };
  });
  const labels: Label[] = list(LABELS, (id) => ({ id, name: `Label ${id}` }));

  const earlier: number[][] = teams.map(() => []);
  const issues: Issue[] = list(issueCount, (id) => {
    const age = 1 - id / issueCount;
    const team = someTeam();
    const recent = earlier[team]!.slice(-50);
    earlier[team]!.push(id);
    // Nearly everything older than two months is finished.
    const old = age * CYCLES_PER_TEAM > 4;
    const status = old && !chance(0.03) ? (chance(0.9) ? 4 : 5) : old ? 3 : below(6);
    const createdAt = NOW - Math.round(age * (NOW - START));
    return {
      id,
      title: `${pick(VERBS)} ${pick(AREAS)} ${pick(DETAILS)}`,
      team,
      status,
      priority: 1 + below(4),
      points: pick([1, 2, 3, 5, 8]),
      creator: below(PEOPLE),
      assignee: status === 3 ? null : pick(members[team]!).id,
      project: chance(0.6) ? team * PROJECTS_PER_TEAM + below(PROJECTS_PER_TEAM) : null,
      cycle:
        status === 3
          ? null
          : team * CYCLES_PER_TEAM + Math.floor((id / issueCount) * CYCLES_PER_TEAM),
      labels: [...new Set(list(below(4), () => below(LABELS)))],
      parent: recent.length && chance(0.15) ? pick(recent) : null,
      blockedBy: recent.length && chance(0.08) ? pick(recent) : null,
      createdAt,
      updatedAt: Math.min(NOW, createdAt + below(14 * DAY)),
    };
  });

  const comments: Comment[] = list(issueCount * COMMENTS_PER_ISSUE, (id) => {
    const issue = pick(issues);
    return {
      id,
      issue: issue.id,
      author: chance(0.8) ? pick(members[issue.team]!).id : below(PEOPLE),
      body: `${pick(REPLIES)} ${pick(REPLIES)}`,
      createdAt: Math.min(NOW, issue.createdAt + below(14 * DAY)),
    };
  }).sort((a, b) => a.createdAt - b.createdAt || a.id - b.id);

  return { people, teams, projects, cycles, labels, issues, comments };
}

export type Workspace = ReturnType<typeof createWorkspace>;
