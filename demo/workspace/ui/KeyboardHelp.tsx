import "./KeyboardHelp.css";
import React from "react";
import { Dialog, Kbd } from "./primitives";
import { useShortcutList } from "./shortcuts";
import type { Shortcut } from "./shortcuts";

/** The app's own groups come first, then those of the page. */
const FIRST = ["General", "Go to"];

export function KeyboardHelp({ onClose }: { onClose(): void }) {
  const groups = new Map<string, Shortcut[]>(FIRST.map((group) => [group, []]));
  for (const shortcut of useShortcutList()) {
    groups.set(shortcut.group, [...(groups.get(shortcut.group) ?? []), shortcut]);
  }
  return (
    <Dialog title="Keyboard shortcuts" onClose={onClose} className="help">
      <div className="help-groups">
        {[...groups].map(([group, shortcuts]) => (
          <section key={group}>
            <h3>{group}</h3>
            <dl>
              {shortcuts.map(({ key, description }) => (
                <div key={key}>
                  <dt>{description}</dt>
                  <dd>
                    <Kbd>{key}</Kbd>
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>
    </Dialog>
  );
}
