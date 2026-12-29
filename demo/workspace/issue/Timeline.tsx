import React, { memo, ReactNode, useRef, useState } from "react";
import { Activity, commentAdded, ME, now, PRIORITIES, STATUSES, TimelineEntry } from "../contract";
import { dispatch, newId, useSelect } from "../runtime";
import { Avatar, Button, formatDate, Kbd, timeAgo, useDirectory } from "../ui/primitives";
import { Markdown } from "./markdown";
import { CycleName } from "./pickers";
import { IssueKey, ProjectLink } from "./shared";
import { isSubmit, useAutosize } from "./text";

type Directory = ReturnType<typeof useDirectory>;

function sentence(activity: Activity, team: number, directory: Directory): ReactNode {
  const { field, actor } = activity;
  const { people, projects, labels } = directory;
  const from = activity.from as number | null;
  const to = activity.to as number | null;
  const names = (ids: number[]) => ids.map((id) => labels[id]?.name ?? "a label").join(", ");
  const project = (id: number) => <ProjectLink id={id} name={projects[id]?.name ?? "a project"} />;
  const cycle = (id: number) => <CycleName id={id} team={team} />;
  switch (field) {
    case "created":
      return "created the issue";
    case "title":
      return <>renamed the issue to &ldquo;{String(activity.to)}&rdquo;</>;
    case "description":
      return "updated the description";
    case "status":
      return `changed the status from ${STATUSES[from!]} to ${STATUSES[to!]}`;
    case "priority":
      return to ? `set the priority to ${PRIORITIES[to]}` : "removed the priority";
    case "points":
      return to ? `set the estimate to ${to} ${to === 1 ? "point" : "points"}` : "removed the estimate";
    case "assignee":
      if (to === null) return `unassigned ${from === null ? "the issue" : people[from]?.name}`;
      return to === actor ? "took the issue" : `assigned the issue to ${people[to]?.name}`;
    case "project":
      if (to !== null) return <>moved the issue to {project(to)}</>;
      return <>removed the issue from {from === null ? "its project" : project(from)}</>;
    case "cycle":
      if (to !== null) return <>added the issue to {cycle(to)}</>;
      return <>removed the issue from {from === null ? "its cycle" : cycle(from)}</>;
    case "labels": {
      const before = (activity.from as number[] | null) ?? [];
      const after = (activity.to as number[] | null) ?? [];
      const added = after.filter((id) => !before.includes(id));
      const removed = before.filter((id) => !after.includes(id));
      const parts = [
        added.length > 0 && `added ${names(added)}`,
        removed.length > 0 && `removed ${names(removed)}`,
      ].filter(Boolean);
      return parts.join(" and ");
    }
    case "parent":
      if (to !== null) return <>made this a sub-issue of <IssueKey id={to} /></>;
      return "removed the parent issue";
    case "blockedBy":
      if (to !== null) return <>marked this as blocked by <IssueKey id={to} /></>;
      return <>removed the blocking issue {from !== null && <IssueKey id={from} />}</>;
    case "dueDate":
      return to === null ? "removed the due date" : `set the due date to ${formatDate(to)}`;
  }
}

/** Saving after each pause makes several edits of one text. They read as one. */
function merge(entries: TimelineEntry[]) {
  const merged: TimelineEntry[] = [];
  for (const entry of entries) {
    const last = merged[merged.length - 1];
    if (
      entry.kind === "activity" &&
      last?.kind === "activity" &&
      (entry.field === "title" || entry.field === "description") &&
      entry.field === last.field &&
      entry.actor === last.actor
    ) {
      merged[merged.length - 1] = entry;
    } else merged.push(entry);
  }
  return merged;
}

const Time = ({ at }: { at: number }) => (
  <time dateTime={new Date(at).toISOString()} title={new Date(at).toLocaleString()}>
    {timeAgo(at)}
  </time>
);

const Comment = memo(({ author, body, at }: { author: number; body: string; at: number }) => {
  const person = useDirectory().people[author] ?? null;
  return (
    <li className="issue-comment">
      <p className="issue-comment-head">
        <Avatar person={person} size={20} />
        <b>{person?.name ?? "Someone"}</b> <Time at={at} />
      </p>
      <Markdown text={body} />
    </li>
  );
});

export function Timeline(props: { id: number; team: number; creator: number; createdAt: number }) {
  const { id, team, creator, createdAt } = props;
  const entries = useSelect("timeline", id);
  const directory = useDirectory();
  const event = (key: string, actor: number, at: number, text: ReactNode) => (
    <li key={key} className="issue-event">
      <Avatar person={directory.people[actor] ?? null} size={16} />
      <span>
        <b>{directory.people[actor]?.name ?? "Someone"}</b> {text} <Time at={at} />
      </span>
    </li>
  );
  return (
    <section aria-labelledby="issue-activity">
      <h2 id="issue-activity">Activity</h2>
      <ol className="issue-timeline">
        {event("created", creator, createdAt, "created the issue")}
        {merge(entries ?? []).map((entry) =>
          entry.kind === "comment" ? (
            <Comment key={`c${entry.id}`} author={entry.author} body={entry.body} at={entry.createdAt} />
          ) : entry.field === "created" ? null : (
            event(entry.id, entry.actor, entry.at, sentence(entry, team, directory))
          )
        )}
      </ol>
      <Composer id={id} />
    </section>
  );
}

/** Unsent comments by issue, kept when the page goes away. */
const drafts = new Map<number, string>();

function Composer({ id }: { id: number }) {
  const [body, setBody] = useState(drafts.get(id) ?? "");
  const area = useRef<HTMLTextAreaElement>(null);
  useAutosize(area, body);
  const write = (text: string) => {
    setBody(text);
    if (text) drafts.set(id, text);
    else drafts.delete(id);
  };
  const send = () => {
    if (!body.trim()) return;
    dispatch(
      commentAdded({ id: newId(), issue: id, author: ME, body: body.trim(), createdAt: now() })
    );
    write("");
    area.current?.focus();
  };
  return (
    <form
      className="issue-composer"
      onSubmit={(e) => {
        e.preventDefault();
        send();
      }}
    >
      <textarea
        ref={area}
        rows={2}
        aria-label="Comment"
        placeholder="Leave a comment..."
        value={body}
        onChange={(e) => write(e.target.value)}
        onKeyDown={(e) => {
          if (!isSubmit(e)) return;
          e.preventDefault();
          send();
        }}
      />
      <div>
        <Kbd>mod+enter</Kbd>
        <Button type="submit" size="small" variant="primary" disabled={!body.trim()}>
          Comment
        </Button>
      </div>
    </form>
  );
}
