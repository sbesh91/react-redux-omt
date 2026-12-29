// Only types are imported, so the tests can run this in Node, which cannot load Redux Toolkit.
import type { AnyAction } from "@reduxjs/toolkit";
import type { synced } from "../contract";

type Synced = ReturnType<typeof synced>;
const SYNCED = "workspace/synced";

/**
 * Adds an action to the list a new store replays. Teammates' updates in a row are merged,
 * so a long session stays quick to replay.
 */
export function record(journal: AnyAction[], action: AnyAction) {
  if (action.type !== SYNCED) {
    journal.push(action);
    return;
  }

  const { created, issues, comments } = (action as Synced).payload;
  const last = journal[journal.length - 1];
  if (last?.type === SYNCED) {
    const { payload } = last as Synced;
    // An update applies what it created, then changes, then comments. Merging must keep
    // the order, since notification ids and who gets notified both depend on it.
    const inOrder =
      (!payload.comments.length || (!created.length && !issues.length)) &&
      (!payload.issues.length || !created.length);
    if (inOrder) {
      payload.created.push(...created);
      payload.issues.push(...issues);
      payload.comments.push(...comments);
      return;
    }
  }
  // A copy, since the lists grow and this action belongs to the caller.
  const payload = { created: [...created], issues: [...issues], comments: [...comments] };
  journal.push({ type: SYNCED, payload });
}
