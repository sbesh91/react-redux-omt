import React, { ReactNode, useEffect, useRef, useState } from "react";
import "./issue.css";
import {
  DONE,
  issueCreated,
  IssueDetail,
  IssueRef,
  issuesDeleted,
  ME,
  now,
  viewOf,
} from "../contract";
import { dispatch, newId, useSelect } from "../runtime";
import {
  Button,
  Dialog,
  EmptyState,
  formatDate,
  IconButton,
  Popover,
  ProgressBar,
  StatusIcon,
  timeAgo,
  toast,
  useDirectory,
} from "../ui/primitives";
import { href, navigate } from "../ui/route";
import { useShortcut } from "../ui/shortcuts";
import { closeIcon, copyIcon, editIcon, plusIcon, trashIcon } from "./icons";
import { IssueSearch } from "./IssueSearch";
import { Markdown } from "./markdown";
import {
  AssigneePicker,
  change,
  CyclePicker,
  DueDatePicker,
  LabelsPicker,
  PointsPicker,
  PriorityPicker,
  ProjectPicker,
  StatusPicker,
  undoAction,
} from "./pickers";
import { copy, CopyLink, FavoriteButton, IssueLink } from "./shared";
import { useAutosize, useOwnedText } from "./text";
import { Timeline } from "./Timeline";

export const IssuePage = ({ id }: { id: number }) => <Page key={id} id={id} />;

function Page({ id }: { id: number }) {
  const issue = useSelect("issueDetail", id);
  const phase = useSelect("status")?.phase;
  if (issue) return <Detail issue={issue} />;
  if (issue === undefined || phase !== "ready") return <p className="issue-note">Loading issue</p>;
  return (
    <EmptyState title="Issue not found">
      <p>It may have been deleted, or the link is from a larger workspace.</p>
      <a href={href({ page: "issues", view: viewOf({ type: "all" }) })}>Show all issues</a>
    </EmptyState>
  );
}

function goBack(team: number) {
  // Only entries of this site count, so Escape never leaves the demo.
  const history = (window as { navigation?: { canGoBack: boolean } }).navigation;
  if (history?.canGoBack) window.history.back();
  else navigate({ page: "issues", view: viewOf({ type: "team", id: team }) });
}

function Detail({ issue }: { issue: IssueDetail }) {
  const { id, key, team, parentRef } = issue;
  const { teams } = useDirectory();
  const [deleting, setDeleting] = useState(false);
  const properties = useRef<HTMLElement>(null);

  const open = (name: string) => () =>
    properties.current?.querySelector<HTMLElement>(`[data-property="${name}"] button`)?.click();
  const group = "Issue";
  useShortcut("s", open("Status"), { description: "Change status", group });
  useShortcut("p", open("Priority"), { description: "Change priority", group });
  useShortcut("a", open("Assignee"), { description: "Assign", group });
  useShortcut("l", open("Labels"), { description: "Change labels", group });
  useShortcut("Escape", () => goBack(team), {
    description: "Go back",
    group,
    enabled: !deleting,
  });

  const property = (name: string, picker: ReactNode) => (
    <div className="issue-property" data-property={name}>
      <span aria-hidden="true">{name}</span>
      {picker}
    </div>
  );
  const ids = [id];

  return (
    <article className="issue-page">
      <header className="issue-bar">
        <nav aria-label="Breadcrumbs">
          <a href={href({ page: "issues", view: viewOf({ type: "team", id: team }) })}>
            {teams[team]?.name ?? "Team"}
          </a>
          {parentRef && (
            <>
              <span aria-hidden="true">/</span>
              <a href={href({ page: "issue", id: parentRef.id })} title={parentRef.title}>
                {parentRef.key}
              </a>
            </>
          )}
          <span aria-hidden="true">/</span>
          <span aria-current="page">{key}</span>
        </nav>
        <FavoriteButton kind="issue" id={id} />
        <CopyLink route={{ page: "issue", id }} />
        <IconButton label="Copy identifier" onClick={() => copy(key, key)}>
          {copyIcon}
        </IconButton>
        <IconButton label="Delete issue" onClick={() => setDeleting(true)}>
          {trashIcon}
        </IconButton>
      </header>

      <div className="issue-scroll">
        <div className="issue-main">
          <Title id={id} title={issue.title} />
          <Description id={id} description={issue.description} />
          <SubIssues issue={issue} />
          <Relations issue={issue} />
          <Timeline id={id} team={team} creator={issue.creator} createdAt={issue.createdAt} />
        </div>

        <aside className="issue-properties" aria-label="Properties" ref={properties}>
          {property("Status", <StatusPicker ids={ids} value={issue.status} />)}
          {property("Priority", <PriorityPicker ids={ids} value={issue.priority} />)}
          {property("Assignee", <AssigneePicker ids={ids} value={issue.assignee} />)}
          {property("Labels", <LabelsPicker ids={ids} value={issue.labels} />)}
          {property("Project", <ProjectPicker ids={ids} value={issue.project} team={team} />)}
          {property("Cycle", <CyclePicker ids={ids} value={issue.cycle} team={team} />)}
          {property("Estimate", <PointsPicker ids={ids} value={issue.points} />)}
          {property("Due date", <DueDatePicker ids={ids} value={issue.dueDate} />)}
          <p className="issue-dates">
            Created {formatDate(issue.createdAt)}
            <br />
            Updated {timeAgo(issue.updatedAt)}
            {issue.completedAt !== null && (
              <>
                <br />
                Completed {formatDate(issue.completedAt)}
              </>
            )}
          </p>
        </aside>
      </div>

      {deleting && (
        <Dialog title={`Delete ${key}?`} onClose={() => setDeleting(false)}>
          <p>&ldquo;{issue.title}&rdquo; and its comments will no longer be shown.</p>
          <div className="issue-dialog-actions">
            <Button type="button" onClick={() => setDeleting(false)}>
              Cancel
            </Button>
            <Button
              type="button"
              variant="danger"
              onClick={() => {
                setDeleting(false);
                dispatch(issuesDeleted({ ids }));
                toast(`Deleted ${key}`, undoAction);
                goBack(team);
              }}
            >
              Delete issue
            </Button>
          </div>
        </Dialog>
      )}
    </article>
  );
}

function Title({ id, title }: { id: number; title: string }) {
  const area = useRef<HTMLTextAreaElement>(null);
  const { text, set, flush } = useOwnedText(title, (next) => {
    if (next.trim()) change([id], { title: next.trim() });
  });
  useAutosize(area, text);
  return (
    <h1 className="issue-title">
      <textarea
        ref={area}
        rows={1}
        aria-label="Title"
        value={text}
        onChange={(e) => set(e.target.value.replace(/\n/g, " "))}
        onBlur={() => {
          const clean = text.trim() || title;
          if (clean !== text) set(clean);
          flush();
        }}
        onKeyDown={(e) => {
          if (e.key !== "Enter" && e.key !== "Escape") return;
          e.preventDefault();
          e.stopPropagation();
          e.currentTarget.blur();
        }}
      />
    </h1>
  );
}

function Description({ id, description }: { id: number; description: string }) {
  const [editing, setEditing] = useState(false);
  const area = useRef<HTMLTextAreaElement>(null);
  const editButton = useRef<HTMLButtonElement>(null);
  const { text, set, flush } = useOwnedText(description, (next) =>
    change([id], { description: next })
  );
  useAutosize(area, editing ? text : "");
  useEffect(() => {
    const input = area.current;
    if (!editing || !input) return;
    input.focus();
    input.setSelectionRange(input.value.length, input.value.length);
  }, [editing]);

  return (
    <section className="issue-description" aria-labelledby="issue-description">
      <h2 id="issue-description">
        Description
        <button
          ref={editButton}
          type="button"
          className="issue-quiet"
          onClick={() => setEditing(!editing)}
          // The press would blur the text first, and the click would then open it again.
          onMouseDown={(e) => editing && e.preventDefault()}
        >
          {editIcon}
          {editing ? "Done" : "Edit"}
          <span className="issue-hidden"> description</span>
        </button>
      </h2>
      {editing ? (
        <textarea
          ref={area}
          rows={4}
          aria-label="Description"
          placeholder="Add a description. **Bold**, `code`, lists, and links work."
          value={text}
          onChange={(e) => set(e.target.value)}
          onBlur={(e) => {
            flush();
            // Still the active element when only the window lost focus.
            if (document.activeElement !== e.target) setEditing(false);
          }}
          onKeyDown={(e) => {
            if (e.key !== "Escape") return;
            e.stopPropagation();
            editButton.current?.focus();
          }}
        />
      ) : (
        <div
          className="issue-description-text"
          onClick={(e) => {
            const link = (e.target as HTMLElement).closest("a");
            if (!link && getSelection()?.isCollapsed !== false) setEditing(true);
          }}
        >
          {text.trim() ? <Markdown text={text} /> : <p className="issue-empty">Add a description</p>}
        </div>
      )}
    </section>
  );
}

function SubIssues({ issue }: { issue: IssueDetail }) {
  const [adding, setAdding] = useState(false);
  const [title, setTitle] = useState("");
  const toggle = useRef<HTMLButtonElement>(null);
  const close = () => {
    toggle.current?.focus();
    setAdding(false);
  };
  const children = issue.children.filter((child) => child.status <= DONE);
  const progress = {
    done: children.filter((child) => child.status === DONE).length,
    started: children.filter((child) => child.status < 2).length,
    total: children.length,
  };
  const add = () => {
    if (!title.trim()) return;
    dispatch(
      issueCreated({
        issue: {
          id: newId(),
          title: title.trim(),
          team: issue.team,
          parent: issue.id,
          project: issue.project,
          status: 2,
        },
        at: now(),
        actor: ME,
      })
    );
    setTitle("");
  };
  return (
    <section aria-labelledby="issue-children">
      <h2 id="issue-children">
        Sub-issues
        {progress.total > 0 && (
          <span className="issue-progress">
            <ProgressBar progress={progress} label="Sub-issues done" /> {progress.done} of{" "}
            {progress.total}
          </span>
        )}
        <button
          ref={toggle}
          type="button"
          className="issue-quiet"
          aria-expanded={adding}
          onClick={() => setAdding(!adding)}
        >
          {plusIcon} Add<span className="issue-hidden"> sub-issue</span>
        </button>
      </h2>
      <ul className="issue-refs">
        {issue.children.map((child) => (
          <li key={child.id}>
            <StatusPicker ids={[child.id]} value={child.status} compact />
            <IssueLink issue={child} />
          </li>
        ))}
      </ul>
      {adding && (
        <form
          className="issue-add"
          onSubmit={(e) => {
            e.preventDefault();
            add();
          }}
          onKeyDown={(e) => {
            if (e.key !== "Escape") return;
            e.stopPropagation();
            close();
          }}
        >
          <input
            autoFocus
            aria-label="Sub-issue title"
            placeholder="Sub-issue title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <Button type="submit" size="small" variant="primary" disabled={!title.trim()}>
            Add
          </Button>
          <Button type="button" size="small" variant="ghost" onClick={close}>
            Close
          </Button>
        </form>
      )}
    </section>
  );
}

function Relations({ issue }: { issue: IssueDetail }) {
  const { id, key, blockedByRef, blocks } = issue;
  const related = [id, ...blocks.map((b) => b.id), ...(blockedByRef ? [blockedByRef.id] : [])];
  const row = (other: IssueRef, onRemove: () => void) => (
    <li key={other.id}>
      <StatusIcon status={other.status} />
      <IssueLink issue={other} />
      <IconButton label={`Remove relation to ${other.key}`} onClick={onRemove}>
        {closeIcon}
      </IconButton>
    </li>
  );
  const add = (label: string, onPick: (other: IssueRef) => void) => (
    <Popover
      trigger={(trigger) => (
        <button type="button" className="issue-quiet" {...trigger}>
          {plusIcon} {label}
        </button>
      )}
    >
      {(close) => (
        <IssueSearch
          exclude={related}
          onPick={(other) => {
            close();
            onPick(other);
          }}
        />
      )}
    </Popover>
  );
  return (
    <section aria-labelledby="issue-relations">
      <h2 id="issue-relations">Relations</h2>
      <div className="issue-relation">
        <h3>Blocked by</h3>
        <ul className="issue-refs">
          {blockedByRef && row(blockedByRef, () => change([id], { blockedBy: null }))}
        </ul>
        {/* An issue has one blocker, so picking another replaces it. */}
        {add(blockedByRef ? "Replace blocker" : "Add blocker", (other) =>
          change([id], { blockedBy: other.id })
        )}
      </div>
      <div className="issue-relation">
        <h3>Blocks</h3>
        <ul className="issue-refs">
          {blocks.map((other) => row(other, () => change([other.id], { blockedBy: null })))}
        </ul>
        {add("Add blocked issue", (other) => {
          change([other.id], { blockedBy: id });
          toast(`${other.key} is now blocked by ${key}`, undoAction);
        })}
      </div>
    </section>
  );
}
