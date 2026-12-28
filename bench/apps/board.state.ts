import {
  combineReducers,
  createEntityAdapter,
  createSlice,
  PayloadAction,
} from "@reduxjs/toolkit";
import { createCachedSelector } from "re-reselect";
import { createWorkerSelector } from "../../src/worker-functions";

interface Task {
  id: number;
  title: string;
  points: number;
  assignee: number;
}

export const COLUMNS = ["To do", "In progress", "In review", "Done"];
const tasks = createEntityAdapter<Task>();

const taskSlice = createSlice({
  name: "board/tasks",
  initialState: tasks.getInitialState(),
  reducers: {
    seedBoard: (_, { payload }: PayloadAction<number>) =>
      tasks.setAll(
        tasks.getInitialState(),
        Array.from({ length: payload }, (_, id) => ({
          id,
          title: `Task ${id}`,
          points: 1 + (id % 8),
          assignee: id % 12,
        }))
      ),
  },
});

export const { seedBoard } = taskSlice.actions;

const columnSlice = createSlice({
  name: "board/columns",
  initialState: COLUMNS.map((): number[] => []),
  reducers: {
    moveTask: (
      columns,
      { payload }: PayloadAction<{ id: number; to: number }>
    ) => {
      const from = columns.find((ids) => ids.includes(payload.id))!;
      from.splice(from.indexOf(payload.id), 1);
      columns[payload.to]!.unshift(payload.id);
    },
  },
  extraReducers: (builder) =>
    builder.addCase(seedBoard, (_, { payload }) =>
      COLUMNS.map((_, column) =>
        Array.from({ length: payload / 4 }, (_, i) => i * 4 + column)
      )
    ),
});

export const { moveTask } = columnSlice.actions;
export const board = combineReducers({
  tasks: taskSlice.reducer,
  columns: columnSlice.reducer,
});

type State = { board: ReturnType<typeof board> };

const cachedColumn = createCachedSelector(
  (state: State) => state.board.tasks.entities,
  (state: State, column: number) => state.board.columns[column]!,
  (entities, ids) => ({
    count: ids.length,
    points: ids.reduce((sum, id) => sum + entities[id]!.points, 0),
    visible: ids.slice(0, 50),
  })
)((_, column) => column);
const column = (state: State, index: number) => cachedColumn(state, index);

const task = (state: State, id: number) => state.board.tasks.entities[id]!;

export const boardSelectors = {
  column: createWorkerSelector("column", column),
  task: createWorkerSelector("task", task),
} as const;
