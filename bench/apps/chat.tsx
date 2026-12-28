import React, { memo } from "react";
import {
  CHANNELS,
  makeMessage,
  Message as MessageType,
  messagesReceived,
} from "./chat.state";
import { dispatch, useSelect } from "./connect";
import { text } from "./dom";

const OPEN = 3;
const BATCH = 5;

function Badge() {
  return <b>{useSelect("totalUnread")}</b>;
}

const Channel = memo(({ name, unread }: { name: string; unread: number }) => (
  <li>
    #{name} {unread > 0 && <b>{unread}</b>}
  </li>
));

function Channels() {
  const channels = useSelect("channelList") ?? [];
  return (
    <ul>
      {channels.map(({ id, name, unread }) => (
        <Channel key={id} name={name} unread={unread} />
      ))}
    </ul>
  );
}

const Message = memo(({ message }: { message: MessageType }) => {
  const author = useSelect("userName", message.authorId);
  return (
    <li>
      <b id={`author-${message.id}`}>{author}</b> <p>{message.text}</p>
    </li>
  );
});

function Thread() {
  const messages = useSelect("thread", OPEN) ?? [];
  return (
    <ol>
      {messages.map((message) => (
        <Message key={message.id} message={message} />
      ))}
    </ol>
  );
}

export const chatApp = (stored: number) => {
  // The first message of each batch lands in the open channel.
  const firstId = (tick: number) => stored + (tick - 1) * BATCH;
  return {
    App: () => (
      <>
        <Badge />
        <Channels />
        <Thread />
      </>
    ),
    step: (tick: number) =>
      dispatch(
        messagesReceived(
          Array.from({ length: BATCH }, (_, i) =>
            makeMessage(
              firstId(tick) + i,
              i ? (OPEN + tick * 3 + i) % CHANNELS : OPEN
            )
          )
        )
      ),
    // The new message is complete once its author's name, a second lookup, is showing.
    done: (tick: number) =>
      !!text(`author-${tick ? firstId(tick) : stored - CHANNELS + OPEN}`),
  };
};
