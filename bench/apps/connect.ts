import type { Action } from "redux";
import type { Mode } from "../harness";
import type { Selectors } from "../store";

let mode: Mode;
export const connect = (m: Mode) => void (mode = m);

export const dispatch = (action: Action) => mode.dispatch(action);

type Rest<F> = F extends (state: any, ...rest: infer R) => unknown ? R : never;

/** `useSelector` or `useWorkerSelector`, depending on the page. Undefined until the worker first replies. */
export const useSelect = <K extends keyof Selectors>(
  name: K,
  ...params: Rest<Selectors[K]["fn"]>
) =>
  mode.useValue(name, params) as ReturnType<Selectors[K]["fn"]> | undefined;
