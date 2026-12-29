import React, { useRef, useState } from "react";
import "./issue.css";
import { issueCreated, ME, NewIssue, now } from "../contract";
import { dispatch, newId } from "../runtime";
import { Button, Dialog, toast, useDirectory } from "../ui/primitives";
import { navigate } from "../ui/route";
import {
  AssigneePicker,
  CyclePicker,
  DueDatePicker,
  LabelsPicker,
  PointsPicker,
  PriorityPicker,
  ProjectPicker,
  StatusPicker,
  TeamPicker,
} from "./pickers";
import { isSubmit } from "./text";

export function CreateIssue(props: { defaults: Partial<NewIssue>; onClose(): void }) {
  const { people, teams, projects } = useDirectory();
  const [issue, setIssue] = useState(props.defaults);
  const [more, setMore] = useState(false);
  const titleInput = useRef<HTMLInputElement>(null);
  const update = (changes: Partial<NewIssue>) => setIssue((before) => ({ ...before, ...changes }));

  const projectTeam = issue.project == null ? undefined : projects[issue.project]?.team;
  // An old link can name a team that does not exist, and the store would drop the issue.
  const team = [issue.team, projectTeam, people[ME]?.team].find((id) => id !== undefined && teams[id]) ?? 0;
  const title = issue.title?.trim();

  const submit = () => {
    if (!title) {
      titleInput.current?.focus();
      return;
    }
    const id = newId();
    dispatch(
      issueCreated({ issue: { status: 2, ...issue, id, title, team }, at: now(), actor: ME })
    );
    toast("Issue created", { label: "Open", run: () => navigate({ page: "issue", id }) });
    if (!more) return props.onClose();
    update({ title: "", description: "" });
    titleInput.current?.focus();
  };

  const picker = { ids: [] };
  return (
    <Dialog title="New issue" onClose={props.onClose} className="issue-create">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
        onKeyDown={(e) => {
          // An open picker has used the key itself.
          if (!isSubmit(e) || e.defaultPrevented) return;
          e.preventDefault();
          submit();
        }}
      >
        <div className="issue-create-row">
          <TeamPicker
            value={team}
            onChange={(next) => update({ team: next, project: null, cycle: null })}
          />
        </div>
        <input
          ref={titleInput}
          autoFocus
          className="issue-create-title"
          aria-label="Title"
          aria-required="true"
          placeholder="Issue title"
          value={issue.title ?? ""}
          onChange={(e) => update({ title: e.target.value })}
        />
        <textarea
          rows={5}
          aria-label="Description"
          placeholder="Add a description..."
          value={issue.description ?? ""}
          onChange={(e) => update({ description: e.target.value })}
        />
        <div className="issue-create-row">
          <StatusPicker {...picker} value={issue.status ?? 2} onChange={(status) => update({ status })} />
          <PriorityPicker
            {...picker}
            value={issue.priority ?? 0}
            onChange={(priority) => update({ priority })}
          />
          <AssigneePicker
            {...picker}
            value={issue.assignee ?? null}
            onChange={(assignee) => update({ assignee })}
          />
          <ProjectPicker
            {...picker}
            team={team}
            value={issue.project ?? null}
            onChange={(project) => update({ project })}
          />
          <CyclePicker
            {...picker}
            team={team}
            value={issue.cycle ?? null}
            onChange={(cycle) => update({ cycle })}
          />
          <LabelsPicker
            {...picker}
            value={issue.labels ?? []}
            onChange={(labels) => update({ labels })}
          />
          <PointsPicker {...picker} value={issue.points ?? 0} onChange={(points) => update({ points })} />
          <DueDatePicker
            {...picker}
            value={issue.dueDate ?? null}
            onChange={(dueDate) => update({ dueDate })}
          />
        </div>
        <div className="issue-dialog-actions">
          <label className="issue-check">
            <input type="checkbox" checked={more} onChange={(e) => setMore(e.target.checked)} />
            Create more
          </label>
          <Button type="submit" variant="primary" disabled={!title}>
            Create issue
          </Button>
        </div>
      </form>
    </Dialog>
  );
}
