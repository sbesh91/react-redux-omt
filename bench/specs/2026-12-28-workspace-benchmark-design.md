# Workspace benchmark design

## Intent

Show whether the worker store holds up at the scale of a real product: a Linear-style single-page app holding a large R&D workspace. The same app runs on the main thread store and on the worker store.

## Data

One size, generated identically on every run.

| Data | Amount |
|---|---:|
| People, in 40 teams | 1,000 |
| Issues over 3 years | 300,000 |
| Comments | 600,000 |
| Projects | 1,200 |
| Two-week cycles, 78 per team | 3,120 |
| Labels | 150 |

Issues link to a team, assignee, creator, project, cycle, labels, parent, and blocking issue. Most old issues are closed, and some teams are busier than others.

## Screen

A sidebar with every team's open issue count, a virtualized issue list grouped by status, an issue detail panel, a filter box, and the progress of the current cycle.

## Scenarios

Each is its own scenario on the same app, with its own row in the results and charts, including the 4x slower CPU runs.

1. **First load:** download the whole workspace and store it.
2. **Live sync:** teammates' changes arrive several times a second.
3. **Filter:** typing narrows issues across the whole workspace.
4. **Switch team:** the list, counts, and cycle progress all change.
5. **Open an issue:** its comments, sub-issues, blocker, and people appear.
6. **Change status:** the issue moves group, and the counts and progress update.

## Constraints

- Both modes run identical reducers, selectors, thunks, and components, and must end with the same UI.
- The heap column counts the main thread only. The results say so, because the worker holds the full copy here.
- No new dependencies.

## Approaches

- **One app, one scenario per action (chosen):** shows which action the worker helps or hurts.
- **One mixed session:** a single number that hides which action caused it.

## Out of scope

Offline storage, conflict resolution, and more than one workspace size.
