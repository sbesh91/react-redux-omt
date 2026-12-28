import React, { memo } from "react";
import { dispatch, useSelect } from "./connect";
import { text, type } from "./dom";
import { field, setField } from "./form.state";

// The input's value lives in the store, the most common way to connect a form to Redux.
const Field = memo(({ name }: { name: string }) => {
  const value = useSelect("fieldValue", name);
  const error = useSelect("fieldError", name);
  return (
    <label>
      {name}
      <input
        id={name}
        value={value ?? ""}
        onChange={(e) => dispatch(setField({ name, value: e.target.value }))}
      />
      <small id={`${name}-length`}>
        {value !== undefined && `${value.length} of 40`}
      </small>
      <em>{error}</em>
    </label>
  );
});

function Submit() {
  const count = useSelect("errorCount");
  return <button disabled={count !== 0}>Save ({count} to fix)</button>;
}

const WORDS = "worker threads";

export const formApp = (fields: number) => {
  // Types all of WORDS into one field, then moves to the next.
  const at = (tick: number) => ({
    name: field(Math.floor(tick / WORDS.length) % fields),
    value: WORDS.slice(0, 1 + (tick % WORDS.length)),
  });
  return {
    App: () => (
      <form>
        {Array.from({ length: fields }, (_, i) => (
          <Field key={i} name={field(i)} />
        ))}
        <Submit />
      </form>
    ),
    step: (tick: number) => type(at(tick).name, at(tick).value),
    done: (tick: number) =>
      tick
        ? text(`${at(tick).name}-length`) === `${at(tick).value.length} of 40`
        : !!text(`${field(fields - 1)}-length`),
  };
};
