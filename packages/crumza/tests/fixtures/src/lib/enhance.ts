export type Disposer = () => void;

export interface Behavior {
  readonly selector?: string;
  attach(element: HTMLElement): Disposer;
}

export interface EnhanceOptions {
  readonly watch?: boolean;
}

/** Wires each behaviour to every element its selector finds. The real one also watches, unless `watch` is false. */
export function enhanceWith(
  behaviors: readonly Behavior[],
  root: ParentNode = document,
  _options: EnhanceOptions = {},
): Disposer {
  const undo: Disposer[] = [];
  for (const behavior of behaviors) {
    for (const element of root.querySelectorAll<HTMLElement>(behavior.selector ?? ':root'))
      undo.push(behavior.attach(element));
  }
  return () => {
    for (const disposer of undo) disposer();
  };
}
