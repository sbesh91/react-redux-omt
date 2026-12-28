import {
  combineReducers,
  createEntityAdapter,
  createSelector,
  createSlice,
  PayloadAction,
} from "@reduxjs/toolkit";
import { createCachedSelector } from "re-reselect";
import { createWorkerSelector } from "../../src/worker-functions";

export interface Message {
  id: number;
  channelId: number;
  authorId: number;
  text: string;
}

export const CHANNELS = 40;
const USERS = 200;

export const makeMessage = (id: number, channelId: number): Message => ({
  id,
  channelId,
  authorId: (id * 7) % USERS,
  text: `Message ${id}, some words about the release going out today`,
});

const messages = createEntityAdapter<Message>();
const messageSlice = createSlice({
  name: "chat/messages",
  initialState: messages.getInitialState(),
  reducers: {
    seedChat: (_, { payload }: PayloadAction<number>) =>
      messages.setAll(
        messages.getInitialState(),
        Array.from({ length: payload }, (_, id) =>
          makeMessage(id, id % CHANNELS)
        )
      ),
    messagesReceived: (state, { payload }: PayloadAction<Message[]>) => {
      messages.addMany(state, payload);
    },
  },
});

export const { seedChat, messagesReceived } = messageSlice.actions;

const channelSlice = createSlice({
  name: "chat/channels",
  initialState: [] as { id: number; name: string; lastRead: number }[],
  reducers: {},
  extraReducers: (builder) =>
    builder.addCase(seedChat, (_, { payload }) =>
      Array.from({ length: CHANNELS }, (_, id) => ({
        id,
        name: `channel-${id}`,
        lastRead: payload - id * CHANNELS,
      }))
    ),
});

const userSlice = createSlice({
  name: "chat/users",
  initialState: [] as { id: number; name: string }[],
  reducers: {},
  extraReducers: (builder) =>
    builder.addCase(seedChat, () =>
      Array.from({ length: USERS }, (_, id) => ({ id, name: `Person ${id}` }))
    ),
});

export const chat = combineReducers({
  messages: messageSlice.reducer,
  channels: channelSlice.reducer,
  users: userSlice.reducer,
});

type State = { chat: ReturnType<typeof chat> };
const { selectAll } = messages.getSelectors<State>((s) => s.chat.messages);

const cachedThread = createCachedSelector(
  selectAll,
  (_: State, channelId: number) => channelId,
  (all, channelId) =>
    all.filter((message) => message.channelId === channelId).slice(-50)
)((_, channelId) => channelId);
const thread = (state: State, channelId: number) =>
  cachedThread(state, channelId);

const channelList = createSelector(
  selectAll,
  (state: State) => state.chat.channels,
  (all, channels) => {
    const unread = channels.map(() => 0);
    for (const { id, channelId } of all) {
      if (id > channels[channelId]!.lastRead) unread[channelId]++;
    }
    return channels.map(({ id, name }) => ({ id, name, unread: unread[id]! }));
  }
);

const totalUnread = createSelector(channelList, (channels) =>
  channels.reduce((sum, channel) => sum + channel.unread, 0)
);

const userName = (state: State, id: number) => state.chat.users[id]!.name;

export const chatSelectors = {
  thread: createWorkerSelector("thread", thread),
  channelList: createWorkerSelector("channelList", channelList),
  totalUnread: createWorkerSelector("totalUnread", totalUnread),
  userName: createWorkerSelector("userName", userName),
} as const;
