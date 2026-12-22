import { labelOf } from '../lib/dom.ts';
import { calm } from '../lib/motion/env.ts';
import { SPRING, springEasing } from '../lib/motion/spring.ts';
import { type RoveKey, roveIndex } from '../lib/roving.ts';

/*
 * What the plain HTML toolbar and the React Toolbar share: the key map, the controls that take part in it, a toggle's
 * name and pop, and where the row is cut for the More menu.
 */

/** What `cz:change` (and React's onPressedChange) carries when a toggle in a toolbar turns on or off. */
export interface ToolbarChangeDetail {
  readonly item: HTMLElement;
  readonly pressed: boolean;
  readonly value: string;
}

const FOCUSABLE = 'button, input, select, textarea, a[href], [tabindex]';

/** True for a control that types: it keeps its own arrow keys. */
export const textEntry = (element: Element): boolean =>
  element.matches('input:not([type="button"], [type="checkbox"], [type="radio"]), textarea, select, [contenteditable]');

/** The toolbar's stops, in order: shown, enabled, and neither in a menu nor moved into the More menu. */
export const controlsOf = (root: HTMLElement): HTMLElement[] =>
  [...root.querySelectorAll<HTMLElement>(FOCUSABLE)].filter(
    (control) =>
      !control.closest('.cz-popover, [data-overflowed]') &&
      !control.matches(':disabled, .cz-glide') &&
      control.getClientRects().length > 0,
  );

/** The toolbar's items that can move into the More menu: its children but plates, tips, popups, spacers and More. */
export const itemsOf = (root: HTMLElement): HTMLElement[] =>
  [...root.children].filter(
    (child): child is HTMLElement =>
      child instanceof HTMLElement &&
      !child.matches('.cz-glide, .cz-tip, .cz-popover, .cz-toolbar-more, .cz-toolbar-spacer'),
  );

/** Where focus stands and what is around it when a key comes. */
export interface ToolbarKeyContext {
  /** The focused control among the stops, or -1 when focus is on something else. */
  readonly index: number;
  readonly count: number;
  readonly rtl?: boolean;
  /** Focus is in a text field or select, which keeps its own keys. */
  readonly typing?: boolean;
}

/**
 * The toolbar's key map: Right and Left move to the next and previous control, wrapping round and mirrored on a
 * right-to-left page; Home and End go to the first and last. Returns the stop to move to, or null to leave the key.
 */
export function toolbarKey(key: RoveKey | string, context: ToolbarKeyContext): number | null {
  if (context.typing || context.index < 0) return null;
  return roveIndex(key, context.index, context.count, { orientation: 'horizontal', rtl: context.rtl ?? false });
}

/** A button's name for a menu row and a change: its label, its tooltip without the key hint, or its text. */
export function nameOf(button: HTMLElement): string {
  return (
    button.getAttribute('aria-label') ??
    button.dataset.tip?.replace(/\s+\S*[⌘⌥⇧⌃]\S*$/u, '') ??
    labelOf(button)
  ).trim();
}

/** Pops a toggle's icon as it turns on. */
export function pop(button: HTMLElement): void {
  const icon = button.querySelector('svg');
  if (!icon || calm(button)) return;
  const { duration, easing } = springEasing(SPRING.pop);
  icon.animate([{ scale: 0.7 }, { scale: 1 }], { duration, easing });
}

/**
 * Where the row is cut for the More menu: the first item whose end, measured from the toolbar's start, passes `room`,
 * and everything after it, moves. A separator never ends the row, so one just before the cut moves too. Returns the
 * index of the first item that moves, or the count when all fit.
 */
export function overflowStart(ends: readonly number[], room: number, separators: readonly boolean[]): number {
  const first = ends.findIndex((end) => end > room);
  if (first < 0) return ends.length;
  return first > 0 && separators[first - 1] ? first - 1 : first;
}
