import React from "react";
import { createRoot } from "react-dom/client";
import "./ui/tokens.css";
import { start, StoreProvider } from "./runtime";
import { App } from "./ui/App";

start();
createRoot(document.getElementById("root")!).render(
  <StoreProvider>
    <App />
  </StoreProvider>
);
