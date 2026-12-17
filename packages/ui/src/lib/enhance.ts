import { type Disposer, trackInput } from './motion/env.ts';

export type { Disposer };

/** How a component wires itself: the elements it takes, or the whole page once when there is no selector. */
export interface Behavior {
  readonly selector?: string;
  attach(element: HTMLElement): Disposer;
}

export interface EnhanceOptions {
  /** Keeps wiring parts as they are added, and undoes parts that leave the page. On by default. */
  readonly watch?: boolean;
}

interface Attachment {
  readonly behavior: Behavior;
  readonly element: HTMLElement;
  readonly undo: Disposer;
}

interface Watch {
  readonly observer: MutationObserver;
  readonly update: (records: readonly MutationRecord[]) => void;
}

// The elements each behaviour holds, for every call still wired, so two calls over the same markup never wire it twice.
const held = new WeakMap<Behavior, WeakSet<Element>>();
const watches = new Set<Watch>();
let wiring = false;

/**
 * Runs a round of wiring or undoing. Every watch first catches up on what the page changed, so nothing is missed, and
 * then none sees what the round itself changed: what a behaviour makes is its own, as a toolbar wires its More menu.
 */
function quietly(work: () => void): void {
  if (wiring) {
    work();
    return;
  }
  wiring = true;
  try {
    const pending = [...watches].map((watch) => [watch, watch.observer.takeRecords()] as const);
    for (const [watch, records] of pending) if (records.length > 0) watch.update(records);
    work();
  } finally {
    for (const watch of watches) watch.observer.takeRecords();
    wiring = false;
  }
}

/** Whether an ancestor of `node` is one of `nodes`. */
function within(node: Element, nodes: ReadonlySet<Element>): boolean {
  for (let up = node.parentElement; up; up = up.parentElement) if (nodes.has(up)) return true;
  return false;
}

/**
 * Wires each behaviour to every element its selector finds inside `root`, and returns one function that undoes it all.
 * A behaviour with no selector attaches once to the page, and only when `root` is the whole document. It also starts
 * the page's input tracking, whose touch listener lets iOS Safari show a press from the first frame.
 *
 * Unless `watch` is false, it keeps watching `root`: parts added later are wired as they arrive, parts taken out of the
 * page are undone, and a part that only moves keeps its wiring. No behaviour wires an element twice, across calls too.
 */
export function enhanceWith(
  behaviors: readonly (Behavior | readonly Behavior[])[],
  root: ParentNode = document,
  options: EnhanceOptions = {},
): Disposer {
  trackInput();
  const all = behaviors.flat();
  const live = new Set<Attachment>();
  const wire = (behavior: Behavior, element: HTMLElement): void => {
    const holding = held.get(behavior) ?? new WeakSet<Element>();
    if (holding.has(element)) return;
    const undo = behavior.attach(element);
    held.set(behavior, holding.add(element));
    live.add({ behavior, element, undo });
  };
  const unwire = (attachment: Attachment): void => {
    live.delete(attachment);
    held.get(attachment.behavior)?.delete(attachment.element);
    attachment.undo();
  };
  quietly(() => {
    for (const behavior of all) {
      if (behavior.selector === undefined) {
        if (root instanceof Document) wire(behavior, root.documentElement);
        continue;
      }
      for (const element of root.querySelectorAll<HTMLElement>(behavior.selector)) wire(behavior, element);
    }
  });

  const parts = all.filter((behavior): behavior is Behavior & { selector: string } => behavior.selector !== undefined);
  let watch: Watch | undefined;
  if (options.watch !== false && parts.length > 0) {
    const any = parts.map((behavior) => behavior.selector).join(', ');
    const update = (records: readonly MutationRecord[]): void => {
      const added = new Set<Element>();
      let removed = false;
      for (const record of records) {
        for (const node of record.removedNodes) removed ||= node instanceof Element;
        for (const node of record.addedNodes) if (node instanceof Element) added.add(node);
      }
      // What left the page is undone; what only moved, or sits in a root not in the page yet, keeps its wiring.
      if (removed) {
        for (const attachment of [...live].reverse()) {
          if (!attachment.element.isConnected && !root.contains(attachment.element)) unwire(attachment);
        }
      }
      // Each new part and the parts inside it, once: a node inside another added node comes with it.
      const fresh = [...added].filter(
        (node) => root.contains(node) && !within(node, added) && (node.matches(any) || node.querySelector(any)),
      );
      for (const behavior of parts) {
        for (const node of fresh) {
          if (node.matches(behavior.selector)) wire(behavior, node as HTMLElement);
          for (const element of node.querySelectorAll<HTMLElement>(behavior.selector)) wire(behavior, element);
        }
      }
    };
    watch = { observer: new MutationObserver((records) => quietly(() => update(records))), update };
    watch.observer.observe(root, { childList: true, subtree: true });
    watches.add(watch);
  }

  return () => {
    if (watch) {
      watches.delete(watch);
      watch.observer.disconnect();
    }
    quietly(() => {
      for (const attachment of [...live].reverse()) unwire(attachment);
    });
  };
}
