export type Disposer = () => void;

export interface Behavior {
  readonly selector?: string;
  attach(element: HTMLElement): Disposer;
}

/** Wires each behaviour to every element its selector finds. */
export function enhanceWith(behaviors: readonly Behavior[], root: ParentNode = document): Disposer {
  const undo: Disposer[] = [];
  for (const behavior of behaviors) {
    for (const element of root.querySelectorAll<HTMLElement>(behavior.selector ?? ':root'))
      undo.push(behavior.attach(element));
  }
  return () => {
    for (const disposer of undo) disposer();
  };
}
