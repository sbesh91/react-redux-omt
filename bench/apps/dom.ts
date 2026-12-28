// Drives the page the way a user would, and reads back what is on screen.
export const text = (id: string) => document.getElementById(id)?.textContent;

/** Replaces an input's text and fires the event React listens to. */
export function type(id: string, value: string) {
  const input = document.getElementById(id) as HTMLInputElement;
  // The prototype setter skips React's own, so React sees the change as the user's.
  Object.getOwnPropertyDescriptor(
    HTMLInputElement.prototype,
    "value"
  )!.set!.call(input, value);
  input.dispatchEvent(new Event("input", { bubbles: true }));
}
