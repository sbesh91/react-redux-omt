import React from "react";
import { Favorite, favoriteToggled, IssueRef } from "../contract";
import { dispatch, useSelect } from "../runtime";
import { IconButton, toast } from "../ui/primitives";
import { href, Route } from "../ui/route";
import { linkIcon, starIcon, starredIcon } from "./icons";

export async function copy(text: string, what: string) {
  try {
    await navigator.clipboard.writeText(text);
    toast(`Copied ${what}`);
  } catch {
    toast(`Could not copy ${what}`);
  }
}

export const CopyLink = ({ route }: { route: Route }) => (
  <IconButton
    label="Copy link"
    onClick={() => copy(new URL(href(route), location.href).href, "link")}
  >
    {linkIcon}
  </IconButton>
);

export function FavoriteButton({ kind, id }: Favorite) {
  const favorites = useSelect("sidebar")?.favorites;
  const on = favorites?.some((f) => f.kind === kind && f.id === id) ?? false;
  return (
    <IconButton
      label={on ? "Remove from favorites" : "Add to favorites"}
      onClick={() => dispatch(favoriteToggled({ kind, id }))}
    >
      {on ? starredIcon : starIcon}
    </IconButton>
  );
}

export const IssueLink = ({ issue }: { issue: IssueRef }) => (
  <a className="issue-link" href={href({ page: "issue", id: issue.id })}>
    <span className="issue-key">{issue.key}</span>
    <span className="issue-link-title">{issue.title}</span>
  </a>
);

/** For an id without a reference, as in a relation that has since changed. */
export function IssueKey({ id }: { id: number }) {
  const issue = useSelect("issueRow", id);
  return (
    <a className="issue-inline-link" href={href({ page: "issue", id })} title={issue?.title}>
      {issue?.key ?? "an issue"}
    </a>
  );
}

export const ProjectLink = ({ id, name }: { id: number; name: string }) => (
  <a className="issue-inline-link" href={href({ page: "project", id })}>
    {name}
  </a>
);
