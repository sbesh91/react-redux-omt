// The benchmark's workspace, with the names, colors, and details that a person looks at.
import { createWorkspace, isOpen } from "../../../bench/apps/workspace.data";
import type { Comment, Cycle, Issue, Notification, Seed } from "../contract";
import { DONE, ME, NOW } from "../contract";

const DAY = 86_400_000;
const CYCLE = 14 * DAY;
const UPCOMING_CYCLES = 2;
const NOTIFICATIONS = 25;

// Each is readable under white text, and as an icon on both themes.
const COLORS = ["#c93a3a", "#b8511b", "#96650f", "#717411", "#3f7f22", "#16804b", "#0f7d78", "#1b75a8", "#3f69d6", "#6d5bd8", "#9a4bc9", "#bd3b94", "#c23a66", "#6b7280"];

const FIRST = ["Maya", "Liam", "Aisha", "Noah", "Sofia", "Kenji", "Elena", "Omar", "Priya", "Lucas", "Ingrid", "Mateo", "Hannah", "Dmitri", "Amara", "Felix", "Yuki", "Rafael", "Clara", "Tariq", "Nina", "Oscar", "Leila", "Hugo", "Grace", "Andrei", "Zoe", "Samuel", "Mei", "Jonas", "Fatima", "Theo", "Ines", "Marcus", "Anika", "Diego", "Ruth", "Pavel", "Chloe", "Kwame"];
const LAST = ["Chen", "Okafor", "Lindqvist", "Garcia", "Novak", "Tanaka", "Haddad", "Murphy", "Rossi", "Patel", "Weber", "Silva", "Kowalski", "Dubois", "Nguyen", "Bennett", "Yilmaz", "Andersen", "Mensah", "Romero", "Fischer", "Ivanova", "Sato", "Walker", "Moreau"];

const TEAMS: [name: string, key: string][] = [
  ["Engineering", "ENG"], ["Design", "DES"], ["Mobile", "MOB"], ["Web Platform", "WEB"],
  ["Infrastructure", "INF"], ["Payments", "PAY"], ["Growth", "GRO"], ["Data", "DAT"],
  ["Security", "SEC"], ["Search", "SRC"], ["API", "API"], ["Customer Support", "SUP"],
  ["Machine Learning", "ML"], ["Billing", "BIL"], ["Identity", "IDN"], ["Integrations", "INT"],
  ["Reliability", "SRE"], ["Quality", "QA"], ["Developer Tools", "DEV"], ["Analytics", "ANA"],
  ["Notifications", "NOT"], ["Onboarding", "ONB"], ["Desktop", "DSK"], ["Marketing Site", "MKT"],
  ["Documentation", "DOC"], ["Research", "RES"], ["Compliance", "CMP"], ["Localization", "LOC"],
  ["Accessibility", "A11Y"], ["Collaboration", "COL"], ["Storage", "STO"], ["Networking", "NET"],
  ["Media", "MED"], ["Partnerships", "PRT"], ["Internal Tools", "ITL"], ["Sales Engineering", "SE"],
  ["Trust and Safety", "TNS"], ["Automation", "AUT"], ["Enterprise", "ENT"], ["Release", "REL"],
];

const SUBJECTS = ["Checkout", "Search", "Billing", "Dashboard", "Audit log", "Permissions", "Offline mode", "Mobile app", "Onboarding", "Webhooks", "Notifications", "Data export", "Single sign-on", "Public API", "File uploads", "Comments", "Editor", "Reporting", "Invoices", "Team invites", "Rate limits", "Backups", "Image pipeline", "Event stream", "Session handling", "Design tokens", "Admin console", "Usage metering", "Feature flags", "Email delivery", "Query engine", "Cache layer", "Localization", "Keyboard navigation", "Templates", "Integrations", "Activity feed", "Access logs", "Mobile sync", "Status page"];
const EFFORTS = ["redesign", "rollout", "performance", "reliability", "migration", "beta", "launch", "cleanup", "foundations", "accessibility", "monitoring", "security review", "consolidation", "self-serve", "for enterprise", "v2", "test coverage", "cost reduction", "documentation", "error handling", "scaling", "quick wins", "instrumentation", "localization", "polish", "automation", "deprecation", "research", "customer requests", "incident follow-up"];
const PROJECT_DESCRIPTIONS = [
  "Bring this up to the quality our largest customers expect, and remove the workarounds support relies on.",
  "Reduce the time it takes to finish the most common tasks, measured before and after.",
  "Replace the oldest parts first, behind a flag, with a rollback path at every step.",
  "Close the gaps found in customer interviews, starting with the most requested.",
  "Make failures visible and easy to recover from, for customers and for the team on call.",
];

const LABELS = ["Bug", "Feature", "Improvement", "Regression", "Polish", "Documentation", "Security", "Performance", "Research", "Tech debt", "Accessibility", "Good first issue", "Customer request", "Needs design", "Needs repro", "Breaking change", "Incident", "Flaky test", "Dependencies", "Refactor", "Design system", "Enterprise", "Quick win", "Experiment", "Compliance", "Localization", "Analytics", "Infrastructure", "Release blocker", "Follow-up"];
const SURFACES = ["iOS", "Android", "Web", "Desktop", "API", "Worker", "Database", "Email"];
const TOPICS = ["crash", "latency", "memory", "layout", "auth", "logging", "caching", "tests", "copy", "upgrade", "timeout", "config", "metrics", "permissions", "cleanup"];

// Shared by all issues, so 300,000 of them hold references and not copies.
const DESCRIPTIONS = [
  "",
  "Several customers reported this over the last week.\n\nSteps to reproduce:\n1. Sign in with an account that has more than one workspace\n2. Open the page on a slow connection\n3. Go back before it finishes loading\n\nExpected: the previous page, as it was.\nActual: an empty page until it is reloaded.",
  "We see this in production about 40 times a day, always for accounts with more than 10,000 records.\n\nThe request succeeds, but takes longer than the client waits.",
  "Follow-up from the last review. The current behavior is confusing because nothing says that the change was saved.\n\nShow a short confirmation, and keep the focus where it was.",
  "This has grown to three code paths that do nearly the same thing. Settle on one, move the callers over, and delete the rest.\n\nNo change in behavior is expected.",
  "Goal: people can finish this without help from support.\n\nAcceptance criteria:\n- Works with only a keyboard\n- Errors say what to do next\n- Covered by an end to end test",
  "The p95 went from 180 ms to 650 ms after the last release. It looks like the index is no longer used when a filter is applied.",
  "Requested by two enterprise customers. They need it before their renewal, so a first version that covers the common case is enough.",
  "Fails about once in 50 runs on CI and never locally. The test probably depends on the order in which two requests finish.",
  "Design is ready. The only open question is what small screens show, and collapsing the side panel is a fine default.",
];

/** Spreads ids evenly, to vary details without another random stream. */
function hash(n: number) {
  n = Math.imul(n ^ (n >>> 16), 0x45d9f3b);
  n = Math.imul(n ^ (n >>> 16), 0x45d9f3b);
  return (n ^ (n >>> 16)) >>> 0;
}
const pick = <T>(from: T[], n: number) => from[n % from.length]!;

export function createSeed(size: number): Seed {
  const data = createWorkspace(size);

  const people = data.people.map((person) => {
    const first = person.id % FIRST.length;
    // The shift by first name keeps neighbors from sharing a last name.
    const last = first + Math.floor(person.id / FIRST.length);
    return { ...person, name: `${FIRST[first]} ${pick(LAST, last)}`, color: pick(COLORS, hash(person.id + 1)) };
  });
  const teams = data.teams.map(({ id }) => {
    const [name, key] = TEAMS[id]!;
    return { id, name, key, color: pick(COLORS, id * 3) };
  });
  const perTeam = data.projects.length / teams.length;
  const projects = data.projects.map((project) => {
    const effort = project.id % perTeam;
    const h = hash(project.id + 1);
    return {
      ...project,
      name: `${pick(SUBJECTS, project.team + effort * 7)} ${EFFORTS[effort]}`,
      color: pick(COLORS, h),
      description: pick(PROJECT_DESCRIPTIONS, h >>> 4),
      targetDate: h % 5 === 0 ? null : NOW + ((h >>> 8) % 300 - 60) * DAY,
    };
  });
  const labels = data.labels.map(({ id }) => {
    const n = id - LABELS.length;
    const name = LABELS[id] ?? `${pick(SURFACES, n)} ${TOPICS[Math.floor(n / SURFACES.length)]}`;
    return { id, name, color: pick(COLORS, id * 5) };
  });

  // The last cycle ends at NOW, so half a cycle later NOW falls in the middle of it.
  const cycles: Cycle[] = data.cycles.map((cycle) => ({
    ...cycle,
    start: cycle.start + CYCLE / 2,
    end: cycle.end + CYCLE / 2,
  }));
  const cyclesPerTeam = cycles.length / teams.length;
  for (const team of teams) {
    for (let n = 0; n < UPCOMING_CYCLES; n++) {
      const start = NOW + CYCLE / 2 + n * CYCLE;
      const name = `Cycle ${cyclesPerTeam + n + 1}`;
      cycles.push({ id: cycles.length, name, team: team.id, start, end: start + CYCLE });
    }
  }

  const numbers = teams.map(() => 0);
  const issues = data.issues.map((issue): Issue => {
    const h = hash(issue.id + 1);
    return {
      ...issue,
      priority: h % 8 === 0 ? 0 : issue.priority,
      number: ++numbers[issue.team]!,
      description: pick(DESCRIPTIONS, h >>> 3),
      dueDate: isOpen(issue) && (h >>> 8) % 3 === 0 ? NOW + ((h >>> 12) % 50 - 10) * DAY : null,
      completedAt: issue.status === DONE ? issue.updatedAt : null,
    };
  });

  // Comments and issues share newId, which starts above every seeded id. With comments below 0 the
  // next issue follows the last one. A gap would turn the table into a hash map, which takes twice
  // as long to copy.
  for (const comment of data.comments) comment.id -= data.comments.length;

  return {
    size,
    people,
    teams,
    projects,
    cycles,
    labels,
    issues,
    comments: data.comments,
    notifications: notify(issues, data.comments, people),
  };
}

/** Assigns some of the newest issues of ME's team to ME, and tells ME about them. */
function notify(issues: Issue[], comments: Comment[], people: Seed["people"]): Notification[] {
  const team = people[ME]!.team;
  const mates = people.filter((person) => person.team === team && person.id !== ME);
  const mine = new Map<number, Comment | null>();
  for (let id = issues.length - 1; id >= 0 && mine.size < NOTIFICATIONS; id--) {
    const issue = issues[id]!;
    if (issue.team !== team || issue.assignee === null) continue;
    issue.assignee = ME;
    mine.set(id, null);
  }
  for (const comment of comments) {
    if (comment.author !== ME && mine.has(comment.issue)) mine.set(comment.issue, comment);
  }
  return [...mine]
    .map(([id, comment], n) => {
      const { createdAt, updatedAt } = issues[id]!;
      const actor = pick(mates, hash(id + 1)).id;
      if (comment && n % 3 !== 0) {
        return { issue: id, actor: comment.author, at: comment.createdAt, kind: "comment" as const };
      }
      return n % 2 === 0
        ? { issue: id, actor, at: createdAt, kind: "assigned" as const }
        : { issue: id, actor, at: updatedAt, kind: "status" as const };
    })
    .sort((a, b) => b.at - a.at)
    .map((notification, n) => ({ id: `seed-${n}`, ...notification, read: n >= 8 }));
}
