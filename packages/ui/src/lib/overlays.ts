import { composing } from './keys.ts';
import { inBrowser } from './motion/env.ts';

/**
 * What is open over the page, in the order it opened: modal dialogs, popovers the browser closes on Escape, and the
 * claims of parts that close on Escape themselves (a tooltip, a hover card, a manual popover). Three questions have
 * one answer here: which modal is on top, who answers Escape, and where toasts live.
 */
export type LayerKind = 'modal' | 'popover' | 'claim';

interface Layer<T> {
  readonly item: T;
  readonly kind: LayerKind;
  readonly close?: () => void;
}

/**
 * The stack itself, apart from the page, so its rules are tested on their own. `alive` says whether an item is still
 * open; one that is not is dropped the next time the stack is read.
 */
export class LayerStack<T> {
  #layers: Layer<T>[] = [];
  readonly #alive: (item: T, kind: LayerKind) => boolean;

  constructor(alive: (item: T, kind: LayerKind) => boolean) {
    this.#alive = alive;
  }

  /**
   * Puts `item` on top, and returns what takes this opening out again. A modal or popover already in the stack keeps
   * its place, so a second report of one opening changes nothing. Each claim is its own layer, on top, since its part
   * has just opened: two on one element are let go one at a time, and letting go twice takes nothing more.
   */
  open(item: T, kind: LayerKind, close?: () => void): () => void {
    if (kind !== 'claim') {
      const known = this.#layers.some((layer) => layer.item === item && layer.kind === kind);
      if (!known) this.#layers.push({ item, kind });
      return () => this.shut(item, kind);
    }
    const layer: Layer<T> = { item, kind, ...(close ? { close } : {}) };
    this.#layers.push(layer);
    return () => {
      this.#layers = this.#layers.filter((one) => one !== layer);
    };
  }

  /** Takes `item` out, wherever it is: every layer of it, or of it as `kind`. */
  shut(item: T, kind?: LayerKind): void {
    this.#layers = this.#layers.filter((layer) => layer.item !== item || (kind !== undefined && layer.kind !== kind));
  }

  #prune(): Layer<T>[] {
    this.#layers = this.#layers.filter((layer) => this.#alive(layer.item, layer.kind));
    return this.#layers;
  }

  /** The modal items still open, bottom first. */
  modals(): T[] {
    return this.#prune()
      .filter((layer) => layer.kind === 'modal')
      .map((layer) => layer.item);
  }

  /**
   * The claim that answers Escape: the top layer, when it is a claim. When the top is a modal or a popover, the
   * browser closes that one itself, so no claim under it answers.
   */
  escape(): { readonly item: T; readonly close?: () => void } | undefined {
    const top = this.#prune().at(-1);
    return top?.kind === 'claim' ? top : undefined;
  }

  /**
   * The popover on top, when a modal dialog is under it. Chrome 125 and Safari 18.0 close the dialog too with the
   * Escape that closes the popover, so the page closes that popover itself and the dialog stays.
   */
  popoverOverModal(): T | undefined {
    const layers = this.#prune();
    const top = layers.at(-1);
    return top?.kind === 'popover' && layers.some((layer) => layer.kind === 'modal') ? top.item : undefined;
  }
}

const isModal = (element: Element): boolean =>
  element instanceof HTMLDialogElement && element.open && element.matches(':modal');
// Manual popovers stay open on Escape; only the ones the browser closes count as a layer it answers for.
const isClosingPopover = (element: Element): boolean =>
  element.matches(':popover-open') && element.getAttribute('popover') !== 'manual';

const stack = new LayerStack<Element>((element, kind) => {
  if (!element.isConnected) return false;
  if (kind === 'modal') return isModal(element);
  if (kind === 'popover') return isClosingPopover(element);
  return true;
});

const listeners = new Set<(top: HTMLDialogElement | null) => void>();
let shown: HTMLDialogElement | null = null;
let started = false;
let removals: MutationObserver | null = null;

/**
 * A framework that unmounts a modal takes it out of the page without closing it, and no event says so. While a modal
 * is on top and someone follows it, the page is watched for that, so the listeners hear of it at once.
 */
function watchRemoval(): void {
  if (!shown || listeners.size === 0) {
    removals?.disconnect();
    removals = null;
    return;
  }
  if (removals) return;
  removals = new MutationObserver(() => {
    if (shown && !(shown.isConnected && isModal(shown))) changed();
  });
  removals.observe(document, { childList: true, subtree: true });
}

/** Tells every listener when the modal on top changes. */
function changed(): void {
  const top = topModal();
  if (top === shown) return;
  shown = top;
  watchRemoval();
  for (const listener of [...listeners]) listener(top);
}

/**
 * Watches the page once, from the first call: dialogs and popovers report their own opening and closing through
 * toggle events, and one Escape listener ahead of everything else hands the key to the top claim.
 */
function start(): void {
  if (started || !inBrowser) return;
  started = true;
  const options = { capture: true } as const;
  // A popover's beforetoggle comes as it opens, so its place in the stack is exact.
  document.addEventListener(
    'beforetoggle',
    (event) => {
      const target = event.target;
      if (!(target instanceof HTMLElement) || target instanceof HTMLDialogElement) return;
      if (target.getAttribute('popover') === 'manual') return;
      if ((event as ToggleEvent).newState === 'open') stack.open(target, 'popover');
      else stack.shut(target, 'popover');
    },
    options,
  );
  // A dialog says whether it is modal only once it is open. Older engines (Chrome 123 to 131, Firefox 128 to 132,
  // Safari 17.5) send no toggle for dialogs: opened() reports one, and modals() finds those nobody reported.
  document.addEventListener(
    'toggle',
    (event) => {
      const target = event.target;
      if (!(target instanceof HTMLDialogElement)) return;
      if ((event as ToggleEvent).newState === 'open' && isModal(target)) stack.open(target, 'modal');
      else stack.shut(target, 'modal');
      changed();
    },
    options,
  );
  document.addEventListener(
    'close',
    (event) => {
      if (event.target instanceof HTMLDialogElement) stack.shut(event.target, 'modal');
      changed();
    },
    options,
  );
  window.addEventListener(
    'keydown',
    (event) => {
      if (event.key !== 'Escape' || event.defaultPrevented || composing(event)) return;
      // A modal nobody reported is on top of everything claimed before it: the browser closes it, not a claim.
      modals();
      const owner = stack.escape();
      if (!owner) {
        const popover = stack.popoverOverModal();
        if (!(popover instanceof HTMLElement)) return;
        // Only the popover closes: some engines would close the dialog under it with the same Escape.
        event.preventDefault();
        event.stopImmediatePropagation();
        popover.hidePopover();
        return;
      }
      // The claim on top owns this Escape: nothing under it, a dialog least of all, closes too.
      event.preventDefault();
      event.stopImmediatePropagation();
      stack.shut(owner.item, 'claim');
      owner.close?.();
    },
    options,
  );
}

/**
 * Notes that `dialog` has just opened as a modal, on top of whatever was open. Call it right after showModal():
 * browsers that send toggle events for dialogs are followed without it, and a second report changes nothing.
 */
export function opened(dialog: HTMLDialogElement): void {
  start();
  if (isModal(dialog)) stack.open(dialog, 'modal');
  changed();
}

/**
 * The modal dialogs open now, bottom first, in the order they opened. A modal opened before the stack was watching
 * comes after the ones it knows, in page order.
 */
export function modals(): HTMLDialogElement[] {
  start();
  if (!inBrowser) return [];
  const known = stack.modals().filter((item): item is HTMLDialogElement => item instanceof HTMLDialogElement);
  const missed = [...document.querySelectorAll('dialog')].filter(
    (dialog) => isModal(dialog) && !known.includes(dialog),
  );
  for (const dialog of missed) stack.open(dialog, 'modal');
  return [...known, ...missed];
}

/** The modal dialog on top, or null. Everything outside it is inert. */
export function topModal(): HTMLDialogElement | null {
  return modals().at(-1) ?? null;
}

/**
 * Where toasts and other live messages must sit to be seen, heard and pressed: inside the top modal while one is
 * open, since everything outside it is inert, else `home`.
 */
export function toastParent<T extends ParentNode>(home: T): HTMLDialogElement | T {
  return topModal() ?? home;
}

/**
 * Calls `listener` with the new top modal (or null) whenever it changes: a dialog opened over it, or the top one
 * closed or taken out of the page. A toaster follows it to keep its list inside the top modal, and home again when the last one closes.
 * Returns a disposer.
 */
export function onModalChange(listener: (top: HTMLDialogElement | null) => void): () => void {
  start();
  if (listeners.size === 0) shown = topModal();
  listeners.add(listener);
  watchRemoval();
  return () => {
    listeners.delete(listener);
    watchRemoval();
  };
}

/**
 * Claims Escape for an open part that closes on Escape by itself, such as a tooltip, a hover card or a manual popover.
 * While it is the top layer, Escape calls `close` and goes no further: a dialog under it stays open. A dialog or
 * popover opened after it takes Escape first. Call it when the part opens; the returned function releases this claim,
 * and only this one, when it closes by other means.
 */
export function claimEscape(element: Element, close: () => void): () => void {
  start();
  // A modal shown without a report, on an engine that sends no toggle for it, goes under the claim, where it opened.
  modals();
  return stack.open(element, 'claim', close);
}
