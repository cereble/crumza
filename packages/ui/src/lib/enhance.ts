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

/** One behaviour wired to one element, held by every call that covers it, and undone when the last lets go. */
interface Wiring {
  readonly undo: Disposer;
  readonly holders: Set<object>;
}

interface Attachment {
  readonly behavior: Behavior;
  readonly element: HTMLElement;
  readonly wiring: Wiring;
}

interface Watch {
  /** Takes the changes its observers saw since it last looked. */
  readonly take: () => MutationRecord[];
  /** Wires the parts that arrived and undoes the ones that left the page. */
  readonly update: (records: readonly MutationRecord[]) => void;
  /** Undoes the parts that left the page, and wires nothing; true when it undid any. */
  readonly prune: () => boolean;
}

// Each behaviour's wiring of each element, shared by every call still wired, so two calls over the same markup wire it
// once, and it stays wired until the last of them lets go.
const wirings = new WeakMap<Behavior, WeakMap<Element, Wiring>>();
const watches = new Set<Watch>();
let busy = false;
// Rounds of undoing that a round of wiring may set off, one taking out what the next undoes; past this it stops.
const ROUNDS = 8;

const removes = (record: MutationRecord): boolean => [...record.removedNodes].some((node) => node.nodeType === 1);

/**
 * Runs a round of wiring or undoing. Every watch first catches up on what the page changed, so nothing is missed, and
 * then none wires what the round itself made: what a behaviour makes is its own, as a toolbar wires its More menu. A
 * wired part the round took out of the page, as one behaviour may as it attaches, is undone at once.
 */
function quietly(work: () => void): void {
  if (busy) {
    work();
    return;
  }
  busy = true;
  try {
    const pending = [...watches].map((watch) => [watch, watch.take()] as const);
    for (const [watch, records] of pending) if (records.length > 0) watch.update(records);
    work();
  } finally {
    for (let round = 0; round < ROUNDS; round++) {
      const left = [...watches].filter((watch) => watch.take().some(removes));
      let undid = false;
      for (const watch of left) undid = watch.prune() || undid;
      if (!undid) break;
    }
    for (const watch of watches) watch.take();
    busy = false;
  }
}

const isElement = (node: ParentNode): node is Element => (node as Node).nodeType === 1;

/** Whether an ancestor of `node` is one of `nodes`. */
function within(node: Element, nodes: ReadonlySet<Element>): boolean {
  for (let up = node.parentElement; up; up = up.parentElement) if (nodes.has(up)) return true;
  return false;
}

/**
 * Reports an error from one behaviour's attach or undo without stopping the rest of the page from being wired or
 * undone: it is thrown again on its own, where the console and error reporting still see it.
 */
function report(error: unknown): void {
  queueMicrotask(() => {
    throw error;
  });
}

/**
 * Wires each behaviour to every element its selector finds inside `root`, and returns one function that undoes it all.
 * A behaviour with no selector attaches once to the page, and only when `root` is the whole document. An element that
 * is not HTML, such as an SVG match, is passed over. It also starts the page's input tracking, whose touch listener
 * lets iOS Safari show a press from the first frame.
 *
 * Unless `watch` is false, it keeps watching `root`: parts added later are wired as they arrive, parts taken out of the
 * page are undone, and a part that only moves keeps its wiring, also out of `root`, until it leaves the page. No
 * behaviour wires an element twice, across calls too: a part two calls cover stays wired until both are undone.
 * A behaviour that throws as it attaches or undoes is reported and skipped; the others carry on.
 */
export function enhanceWith(
  behaviors: readonly (Behavior | readonly Behavior[])[],
  root: ParentNode = document,
  options: EnhanceOptions = {},
): Disposer {
  trackInput();
  const all = behaviors.flat();
  const live = new Set<Attachment>();
  // This call, as one of the holders of what it wires.
  const me = {};
  const wire = (behavior: Behavior, element: HTMLElement): void => {
    const own = wirings.get(behavior) ?? new WeakMap<Element, Wiring>();
    wirings.set(behavior, own);
    const known = own.get(element);
    if (known) {
      if (known.holders.has(me)) return;
      known.holders.add(me);
      live.add({ behavior, element, wiring: known });
      return;
    }
    let undo: Disposer | undefined;
    try {
      undo = behavior.attach(element);
    } catch (error) {
      report(error);
      return;
    }
    const wiring: Wiring = { undo: undo ?? (() => {}), holders: new Set([me]) };
    own.set(element, wiring);
    live.add({ behavior, element, wiring });
  };
  const unwire = (attachment: Attachment): void => {
    live.delete(attachment);
    const { behavior, element, wiring } = attachment;
    wiring.holders.delete(me);
    if (wiring.holders.size > 0) return;
    const own = wirings.get(behavior);
    if (own?.get(element) === wiring) own.delete(element);
    try {
      wiring.undo();
    } catch (error) {
      report(error);
    }
  };

  const parts = all.filter((behavior): behavior is Behavior & { selector: string } => behavior.selector !== undefined);
  const any = parts.map((behavior) => behavior.selector).join(', ');
  /**
   * Wires the parts in and under `nodes`, and the page-level behaviours on `page`: one search per subtree with every
   * selector at once, then each match tested against each behaviour. Behaviours run in their order, each over its
   * parts in page order. What the search did not find, such as what a behaviour makes as it wires, is not wired.
   */
  const wireIn = (nodes: readonly ParentNode[], page: HTMLElement | null): void => {
    const found: Element[] = [];
    if (parts.length > 0) {
      for (const node of nodes) {
        if (isElement(node) && node.matches(any)) found.push(node);
        found.push(...node.querySelectorAll(any));
      }
    }
    for (const behavior of all) {
      if (behavior.selector === undefined) {
        if (page) wire(behavior, page);
        continue;
      }
      for (const element of found) {
        if (element instanceof HTMLElement && element.matches(behavior.selector) && root.contains(element)) {
          wire(behavior, element);
        }
      }
    }
  };

  // A behaviour with no selector takes the whole page, so only a call over the whole document runs it.
  quietly(() => wireIn([root], (root as Node).nodeType === 9 ? (root as Document).documentElement : null));

  let watch: Watch | undefined;
  let observers: MutationObserver[] = [];
  if (options.watch !== false && parts.length > 0) {
    const page = (root as Node).nodeType === 9 ? (root as Document) : (root as Node).ownerDocument;
    // What left the page is undone; what only moved, or sits in a root not in the page yet, keeps its wiring.
    const gone = (element: Element): boolean => !element.isConnected && !root.contains(element);
    // A part moved out of the root but still in the page leaves it out of the root's sight: while any is out there,
    // the whole page is watched too, so its removal is seen.
    let straying = false;
    const watchStrays = (): void => {
      const out = [...live].some(({ element }) => element.isConnected && !root.contains(element));
      if (out === straying || !page) return;
      straying = out;
      if (out) strays.observe(page, { childList: true, subtree: true });
      else strays.disconnect();
    };
    const prune = (): boolean => {
      let undid = false;
      for (const attachment of [...live].reverse()) {
        if (!gone(attachment.element)) continue;
        unwire(attachment);
        undid = true;
      }
      watchStrays();
      return undid;
    };
    const update = (records: readonly MutationRecord[]): void => {
      const added = new Set<Element>();
      for (const record of records) {
        for (const node of record.addedNodes) if (node instanceof Element) added.add(node);
      }
      if (records.some(removes)) prune();
      // Each new part and the parts inside it, once: a node inside another added node comes with it.
      wireIn(
        [...added].filter((node) => root.contains(node) && !within(node, added)),
        null,
      );
      // A part leaves the root only with a removal, seen above; one out there may have come back.
      if (straying) watchStrays();
    };
    const observer = new MutationObserver((records) => quietly(() => update(records)));
    const strays = new MutationObserver((records) => quietly(() => update(records)));
    observers = [observer, strays];
    watch = { take: () => observers.flatMap((one) => one.takeRecords()), update, prune };
    observer.observe(root, { childList: true, subtree: true });
    watches.add(watch);
  }

  return () => {
    if (watch) {
      watches.delete(watch);
      for (const one of observers) one.disconnect();
    }
    quietly(() => {
      for (const attachment of [...live].reverse()) unwire(attachment);
    });
  };
}
