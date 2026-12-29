import React, { FormEvent, memo, useState } from "react";
import { ME, now, projectCreated, viewOf } from "../contract";
import {
  Dot,
  DueDatePicker,
  PeopleMenu,
  PersonFace,
  Picker,
  TeamPicker,
} from "../issue/pickers";
import { CopyLink, FavoriteButton } from "../issue/shared";
import { IssuesView } from "../list/IssuesView";
import { dispatch, newId, useSelect } from "../runtime";
import { Avatar, Button, Dialog, EmptyState, formatDate, useDirectory } from "../ui/primitives";
import { href, navigate } from "../ui/route";
import { Embedded, PageHead, ProgressCell, TeamFilter, useView } from "./shared";

const PAGE = 100;

export const ProjectsPage = ({ team }: { team: number | null }) => <Projects key={team} team={team} />;

function Projects({ team }: { team: number | null }) {
  const projects = useSelect("projects", team);
  const [query, setQuery] = useState("");
  const [limit, setLimit] = useState(PAGE);
  const [creating, setCreating] = useState(false);

  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const found = (projects ?? []).filter(({ name }) =>
    words.every((word) => name.toLowerCase().includes(word))
  );
  return (
    <div className="pages-page">
      <PageHead title="Projects">
        <TeamFilter team={team} onChange={(next) => navigate({ page: "projects", team: next })} />
        <input
          type="search"
          aria-label="Filter projects"
          placeholder="Filter projects..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setLimit(PAGE);
          }}
        />
        <span className="pages-space" />
        <Button size="small" variant="primary" onClick={() => setCreating(true)}>
          New project
        </Button>
      </PageHead>
      {!projects ? (
        <p className="pages-note">Loading projects</p>
      ) : !found.length ? (
        <EmptyState title={query ? "No matching projects" : "No projects yet"} />
      ) : (
        <table className="pages-table">
          <thead>
            <tr>
              <th scope="col">Name</th>
              <th scope="col">Team</th>
              <th scope="col">Lead</th>
              <th scope="col">Progress</th>
              <th scope="col">Issues</th>
              <th scope="col">Target date</th>
            </tr>
          </thead>
          <tbody>
            {found.slice(0, limit).map(({ progress, ...project }) => (
              <Row
                key={project.id}
                id={project.id}
                name={project.name}
                color={project.color}
                team={project.team}
                lead={project.lead}
                targetDate={project.targetDate}
                {...progress}
              />
            ))}
          </tbody>
        </table>
      )}
      {found.length > limit && (
        <p className="pages-note">
          <Button size="small" onClick={() => setLimit(limit + PAGE)}>
            Show more
          </Button>{" "}
          {limit} of {found.length} shown
        </p>
      )}
      {creating && <CreateProject team={team} onClose={() => setCreating(false)} />}
    </div>
  );
}

/** With plain values, so a change to one project renders one row. */
const Row = memo(
  (props: {
    id: number;
    name: string;
    color: string;
    team: number;
    lead: number;
    targetDate: number | null;
    done: number;
    started: number;
    total: number;
  }) => {
    const { id, name, color, team, lead, targetDate, done, started, total } = props;
    const { people, teams } = useDirectory();
    const late = targetDate !== null && targetDate < now() && done < total;
    return (
      <tr>
        <th scope="row">
          <a href={href({ page: "project", id })}>
            <Dot color={color} /> {name}
          </a>
        </th>
        <td>{teams[team]?.name}</td>
        <td>
          <span className="pages-person">
            <Avatar person={people[lead] ?? null} size={18} /> {people[lead]?.name}
          </span>
        </td>
        <td>
          <ProgressCell progress={{ done, started, total }} label={`${name} progress`} />
        </td>
        <td className="pages-number">{total}</td>
        <td className={late ? "pages-late" : undefined}>
          {targetDate === null ? "None" : formatDate(targetDate)}
          {late && <span className="issue-hidden"> (overdue)</span>}
        </td>
      </tr>
    );
  }
);

const COLORS = ["#c93a3a", "#b8511b", "#96650f", "#3f7f22", "#0f7d78", "#1b75a8", "#6d5bd8", "#bd3b94"];

function CreateProject(props: { team: number | null; onClose(): void }) {
  const { people } = useDirectory();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [team, setTeam] = useState(props.team ?? people[ME]?.team ?? 0);
  const [lead, setLead] = useState(ME);
  const [targetDate, setTargetDate] = useState<number | null>(null);
  const [color, setColor] = useState(COLORS[0]!);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const id = newId();
    dispatch(
      projectCreated({
        id,
        name: name.trim(),
        description: description.trim(),
        team,
        lead,
        targetDate,
        color,
      })
    );
    props.onClose();
    navigate({ page: "project", id });
  };
  return (
    <Dialog title="New project" onClose={props.onClose} className="issue-create">
      <form onSubmit={submit}>
        <input
          className="issue-create-title"
          aria-label="Name"
          aria-required="true"
          placeholder="Project name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <textarea
          rows={3}
          aria-label="Description"
          placeholder="What is this project for?"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <div className="issue-create-row">
          <TeamPicker<number> value={team} onChange={setTeam} />
          <Picker
            name="Lead"
            face={<PersonFace id={lead} />}
            menu={(close) => (
              <PeopleMenu<number> name="Lead" value={lead} onSelect={setLead} close={close} />
            )}
          />
          <DueDatePicker ids={[]} name="Target date" value={targetDate} onChange={setTargetDate} />
        </div>
        <fieldset className="pages-colors">
          <legend>Color</legend>
          {COLORS.map((option, i) => (
            <input
              key={option}
              type="radio"
              name="project-color"
              aria-label={`Color ${i + 1}`}
              checked={color === option}
              onChange={() => setColor(option)}
              style={{ background: option }}
            />
          ))}
        </fieldset>
        <div className="issue-dialog-actions">
          <Button onClick={props.onClose}>Cancel</Button>
          <Button type="submit" variant="primary" disabled={!name.trim()}>
            Create project
          </Button>
        </div>
      </form>
    </Dialog>
  );
}

export const ProjectPage = ({ id }: { id: number }) => <Project key={id} id={id} />;

function Project({ id }: { id: number }) {
  const project = useSelect("project", id);
  const phase = useSelect("status")?.phase;
  const { people, teams } = useDirectory();
  const [view, setView] = useView({ type: "project", id });
  if (project === undefined || (!project && phase !== "ready")) {
    return <p className="pages-note">Loading project</p>;
  }
  if (!project) {
    return (
      <EmptyState title="Project not found">
        <a href={href({ page: "projects", team: null })}>Show all projects</a>
      </EmptyState>
    );
  }
  const { name, description, progress, team, lead, targetDate, color } = project;
  return (
    <Embedded
      title={name}
      actions={
        <>
          <FavoriteButton kind="project" id={id} />
          <CopyLink route={{ page: "project", id }} />
        </>
      }
      summary={
        <>
          <div className="pages-summary-row">
            <a href={href({ page: "projects", team })}>All projects</a>
            <span className="pages-person">
              <Dot color={color} />
              <a href={href({ page: "issues", view: viewOf({ type: "team", id: team }) })}>
                {teams[team]?.name}
              </a>
            </span>
            <span className="pages-person">
              <Avatar person={people[lead] ?? null} size={18} /> {people[lead]?.name}
            </span>
            {targetDate !== null && <span>Target {formatDate(targetDate)}</span>}
          </div>
          {description && <p>{description}</p>}
          <div className="pages-summary-row">
            <ProgressCell progress={progress} label={`${name} progress`} />
            <span className="pages-muted">
              {progress.done} of {progress.total} issues done, {progress.started} started
            </span>
          </div>
        </>
      }
    >
      <IssuesView view={view} onChange={setView} title="Issues" />
    </Embedded>
  );
}
