// The teammates: a stream of updates like the ones a server would push.
import { AnyAction } from "@reduxjs/toolkit";
import { Comment, IssueChanges, NewIssue, now, synced } from "../contract";

const PEOPLE = 1_000;
const TEAMS = 40;
const RECENT = 2_000;

const TITLES = [
  "Checkout button stays disabled after a failed payment",
  "Search results jump while typing",
  "Add keyboard navigation to the date picker",
  "Export fails for workspaces with archived projects",
  "Login page flashes the old theme",
  "Retry webhooks that time out",
  "Show who changed a setting in the audit log",
  "Reduce memory use of the activity chart",
];
const COMMENTS = [
  "Picked this up, I should have something to review today.",
  "I can reproduce it on staging, but not locally.",
  "The fix is out, can someone confirm?",
  "Moving this along, the design is approved.",
  "Two more customers reported this today.",
  "Let's keep this small and do the rest in a follow-up.",
];
// In review, in progress, todo, and done come up more often than backlog and canceled.
const STATUS_ODDS = [0, 0, 1, 1, 1, 2, 2, 3, 4, 4, 4, 5];

const below = (n: number) => Math.floor(Math.random() * n);
const pick = <T>(from: T[]) => from[below(from.length)]!;
const chance = (p: number) => Math.random() < p;

function randomChanges(actor: number): IssueChanges {
  const kind = Math.random();
  if (kind < 0.55) return { status: pick(STATUS_ODDS) };
  if (kind < 0.8) return { priority: 1 + below(4) };
  // People mostly take issues themselves.
  return { assignee: chance(0.85) ? actor : null };
}

export function randomSync(size: number, newId: () => number) {
  const at = now();
  // Mostly the newest issues, which are the ones people have on screen.
  const recent = () => size - 1 - Math.floor(Math.min(size, RECENT) * Math.random() ** 2);
  // Never the signed-in person, who is number 0.
  const someone = () => 1 + below(PEOPLE - 1);

  const issues = Array.from({ length: 1 + below(3) }, () => {
    const actor = someone();
    return { id: recent(), changes: randomChanges(actor), actor, at };
  });
  const comments: Comment[] = chance(0.3)
    ? [{ id: newId(), issue: recent(), author: someone(), body: pick(COMMENTS), createdAt: at }]
    : [];
  const created: { issue: NewIssue; actor: number; at: number }[] = [];
  if (chance(0.04)) {
    // The first people each belong to the team with the same number.
    const team = below(TEAMS);
    const issue = {
      id: newId(),
      title: pick(TITLES),
      team,
      status: 2,
      priority: 1 + below(4),
      assignee: team,
    };
    created.push({ issue, actor: someone(), at });
  }
  return synced({ issues, created, comments });
}

interface Connection {
  /** `due` is when the page should have shown the first update that this one stands for. */
  send(action: AnyAction, due: number): void;
  pending(): number;
  skipped(count: number): void;
  newId(): number;
}

/** Returns a function that sets the rate per second and workspace size. A rate of 0 pauses. */
export function createSimulator({ send, pending, skipped, newId }: Connection) {
  let timer: any;

  return (rate: number, size: number) => {
    clearTimeout(timer);
    if (rate <= 0) return;

    const period = 1_000 / rate;
    let due = performance.now() + period;
    let firstDue: number | null = null;
    const tick = () => {
      // A skipped update is as late as the next one sent, whichever thread was behind.
      firstDue ??= due;
      // Updates that came due while this thread was blocked never got a tick of their own.
      const missed = Math.floor((performance.now() - due) / period);
      if (missed > 0) {
        skipped(missed);
        due += missed * period;
      }
      due += period;
      // Set before sending, which may pause or change the rate.
      timer = setTimeout(tick, Math.max(0, due - performance.now()));
      // One at a time, so both modes have the same queue.
      if (pending() > 0) return skipped(1);
      send(randomSync(size, newId), firstDue);
      firstDue = null;
    };
    timer = setTimeout(tick, period);
  };
}
