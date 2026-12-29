import "./SaveView.css";
import React, { useState } from "react";
import { viewSaved } from "../contract";
import type { ViewSpec } from "../contract";
import { dispatch, newId } from "../runtime";
import { Button, Dialog, toast } from "./primitives";

export function SaveViewButton({ view }: { view: ViewSpec }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button size="small" variant="ghost" onClick={() => setOpen(true)}>
        Save view
      </Button>
      {open && <SaveViewDialog view={view} onClose={() => setOpen(false)} />}
    </>
  );
}

function SaveViewDialog({ view, onClose }: { view: ViewSpec; onClose(): void }) {
  const [name, setName] = useState("");
  const trimmed = name.trim();
  return (
    <Dialog title="Save view" onClose={onClose} className="save-view">
      <form
        onSubmit={(event) => {
          event.preventDefault();
          if (!trimmed) return;
          dispatch(viewSaved({ id: `view-${newId()}`, name: trimmed, view }));
          toast(`Saved view "${trimmed}"`);
          onClose();
        }}
      >
        <label>
          Name
          <input value={name} onChange={(event) => setName(event.target.value)} maxLength={60} required autoComplete="off" />
        </label>
        <p>Keeps the filters, search, grouping, order, and layout. It appears in the sidebar.</p>
        <footer>
          <Button onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="primary" disabled={!trimmed}>
            Save view
          </Button>
        </footer>
      </form>
    </Dialog>
  );
}
