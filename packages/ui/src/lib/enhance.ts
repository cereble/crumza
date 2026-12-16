import { type Disposer, trackInput } from './motion/env.ts';

export type { Disposer };

/** How a component wires itself: the elements it takes, or the whole page once when there is no selector. */
export interface Behavior {
  readonly selector?: string;
  attach(element: HTMLElement): Disposer;
}

/**
 * Wires each behaviour to every element its selector finds inside `root`, and returns one function that undoes it all.
 * A behaviour with no selector attaches once to the page, and only when `root` is the whole document. It also starts
 * the page's input tracking, whose touch listener lets iOS Safari show a press from the first frame.
 */
export function enhanceWith(
  behaviors: readonly (Behavior | readonly Behavior[])[],
  root: ParentNode = document,
): Disposer {
  trackInput();
  const undo: Disposer[] = [];
  for (const behavior of behaviors.flat()) {
    if (behavior.selector === undefined) {
      if (root instanceof Document) undo.push(behavior.attach(root.documentElement));
      continue;
    }
    for (const element of root.querySelectorAll<HTMLElement>(behavior.selector)) undo.push(behavior.attach(element));
  }
  return () => {
    for (const dispose of undo.splice(0).reverse()) dispose();
  };
}
