import React, { memo } from "react";
import { COLUMNS, moveTask } from "./board.state";
import { dispatch, useSelect } from "./connect";

const Card = memo(({ id }: { id: number }) => {
  const task = useSelect("task", id);
  return (
    <li data-id={id}>
      {task && (
        <>
          <h4>{task.title}</h4>
          <p>
            {task.points} points, person {task.assignee}
          </p>
        </>
      )}
    </li>
  );
});

function Column({ index }: { index: number }) {
  const column = useSelect("column", index);
  return (
    <section>
      <h3>
        {COLUMNS[index]} {column && `${column.count} (${column.points} points)`}
      </h3>
      <ul id={`column-${index}`}>
        {column?.visible.map((id) => (
          <Card key={id} id={id} />
        ))}
      </ul>
    </section>
  );
}

export const boardApp = (tasks: number) => {
  const move = (tick: number) => {
    const id = tick % tasks;
    return { id, to: (id + 1 + Math.floor(tick / tasks)) % COLUMNS.length };
  };
  return {
    App: () => (
      <>
        {COLUMNS.map((name, i) => (
          <Column key={name} index={i} />
        ))}
      </>
    ),
    step: (tick: number) => dispatch(moveTask(move(tick))),
    done: (tick: number) => {
      // On load the last column fills last. After a move the card must be on top of its new column.
      if (!tick) return !!document.querySelector("#column-3 li:last-child h4");
      const { id, to } = move(tick);
      return !!document.querySelector(
        `#column-${to} li:first-child[data-id="${id}"] h4`
      );
    },
  };
};
