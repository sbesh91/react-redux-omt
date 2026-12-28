import React from "react";
import { dispatch, useSelect } from "./connect";
import { text } from "./dom";
import { loadThunks } from "./load.state";

let tick = 0;

export const loadApp = {
  App: () => {
    const feed = useSelect("feed");
    return (
      <>
        <button id="refresh" onClick={() => dispatch(loadThunks.refresh(tick))}>
          Refresh
        </button>
        <p id="loaded">{feed && `Load ${feed.tick}: ${feed.count} posts`}</p>
        <ul>
          {feed?.top.map((post) => (
            <li key={post.id}>
              <b>{post.title}</b> {post.author}, {post.likes} likes
            </li>
          ))}
        </ul>
      </>
    );
  },
  step: (t: number) => {
    tick = t;
    document.getElementById("refresh")!.click();
  },
  done: (t: number) => !!text("loaded")?.startsWith(`Load ${t}:`),
};
