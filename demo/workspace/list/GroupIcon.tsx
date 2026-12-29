import React from "react";
import type { GroupBy } from "../contract";
import { Dot } from "../issue/pickers";
import { Avatar, PriorityIcon, StatusIcon, useDirectory } from "../ui/primitives";

/** The name of the group is always next to it. */
export function GroupIcon({ groupBy, group }: { groupBy: GroupBy; group: string }) {
  const { people, projects, labels } = useDirectory();
  const id = Number(group);
  const color = groupBy === "project" ? projects[id]?.color : labels[id]?.color;
  return (
    <span className="list-group-icon" aria-hidden="true">
      {groupBy === "status" && <StatusIcon status={id} />}
      {groupBy === "priority" && <PriorityIcon priority={id} />}
      {groupBy === "assignee" && <Avatar person={people[id] ?? null} size={18} />}
      {(groupBy === "project" || groupBy === "label") && <Dot color={color ?? "var(--border)"} />}
    </span>
  );
}
