import React, { useState } from "react";
import { notificationsRead, SelectorMap, STATUSES } from "../contract";
import { dispatch, useSelect } from "../runtime";
import { Avatar, Button, EmptyState, StatusIcon, timeAgo, useDirectory } from "../ui/primitives";
import { href } from "../ui/route";
import { PageHead } from "./shared";

type Item = ReturnType<SelectorMap["inbox"]>[number];

const TEXT = {
  assigned: () => "assigned this to you",
  comment: () => "commented",
  status: ({ ref }: Item) => `changed the status${ref ? `, now ${STATUSES[ref.status]}` : ""}`,
};

export function InboxPage() {
  const items = useSelect("inbox");
  const { people } = useDirectory();
  const [unreadOnly, setUnreadOnly] = useState(false);
  if (!items) return <p className="pages-note">Loading inbox</p>;
  const unread = items.filter((item) => !item.read);
  const shown = unreadOnly ? unread : items;
  const mark = (ids: string[] | "all", read: boolean) => dispatch(notificationsRead({ ids, read }));

  return (
    <div className="pages-page">
      <PageHead title="Inbox">
        <span className="pages-muted">{unread.length} unread</span>
        <span className="pages-space" />
        <Button size="small" aria-pressed={unreadOnly} onClick={() => setUnreadOnly(!unreadOnly)}>
          Unread only
        </Button>
        <Button size="small" disabled={!unread.length} onClick={() => mark("all", true)}>
          Mark all as read
        </Button>
      </PageHead>
      {!shown.length && (
        <EmptyState title={unreadOnly && items.length ? "No unread notifications" : "Inbox is empty"}>
          <p>Assignments, comments, and status changes on your issues appear here.</p>
        </EmptyState>
      )}
      <ul className="pages-inbox">
        {shown.map((item) => {
          const person = people[item.actor] ?? null;
          const content = (
            <>
              <Avatar person={person} size={24} />
              <span className="pages-inbox-text">
                <span className="pages-inbox-title">
                  {item.ref && <StatusIcon status={item.ref.status} />}
                  {item.ref ? `${item.ref.key} ${item.ref.title}` : "Deleted issue"}
                </span>
                <span className="pages-muted">
                  {person?.name ?? "Someone"} {TEXT[item.kind](item)} · {timeAgo(item.at)}
                </span>
              </span>
            </>
          );
          return (
            <li key={item.id} className={item.read ? undefined : "pages-unread"}>
              {item.ref ? (
                <a
                  id={`note-${item.id}`}
                  href={href({ page: "issue", id: item.ref.id })}
                  onClick={() => !item.read && mark([item.id], true)}
                >
                  {!item.read && <span className="issue-hidden">Unread: </span>}
                  {content}
                </a>
              ) : (
                <div id={`note-${item.id}`}>{content}</div>
              )}
              <Button
                size="small"
                variant="ghost"
                aria-describedby={`note-${item.id}`}
                onClick={() => mark([item.id], !item.read)}
              >
                {item.read ? "Mark as unread" : "Mark as read"}
              </Button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
