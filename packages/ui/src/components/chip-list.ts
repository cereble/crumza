import { EASE_OUT } from '../lib/motion/animate.ts';
import { calm } from '../lib/motion/env.ts';
import { SPRING, springEasing } from '../lib/motion/spring.ts';

/*
 * A chip input's list: what turns typed or pasted text into values, and how its chips come and go. Shared by the
 * React component and the plain HTML behaviour, and by the multi select's chips. `isEmail` and `SEPARATORS` are public,
 * for the script that sends a form; the rest is the chip input's own and may change.
 */

/** The keys that turn what is typed into a chip unless a field asks for others: comma, semicolon, space and Enter. */
export const SEPARATORS: readonly string[] = [',', ';', ' ', 'Enter'];

const EMAIL = /^[^\s@<>()[\]\\,;:"]+@(?:[^\s@<>()[\]\\,;:".]+\.)+[^\s@<>()[\]\\,;:".]{2,}$/;

/** True for something shaped like an email address: a name, an @ and a domain with a dot in it. */
export function isEmail(value: string): boolean {
  return EMAIL.test(value);
}

const literal = (char: string): string => char.replace(/[\\\]^-]/g, '\\$&');

/** The characters among the separators. Tabs and new lines always end a value: a one-line field cannot hold them. */
function cuts(separators: readonly string[], space: boolean): RegExp {
  const marks = separators.filter((key) => key.length === 1 && key !== ' ').map(literal);
  return new RegExp(`[${marks.join('')}${space && separators.includes(' ') ? '\\s' : ''}\\t\\r\\n]`);
}

/**
 * The values in typed or pasted text, in order: split on the separators, new lines and tabs, each one trimmed.
 * "Ada Park <ada@example.com>", as a mail app copies it, gives the address alone, even with a quoted name.
 */
export function splitValues(text: string, separators: readonly string[] = SEPARATORS): string[] {
  const values: string[] = [];
  // A quoted name may hold a separator, as in "Park, Ada" <ada@example.com>, so names before an address go first.
  for (const piece of text.replace(/"[^"]*"\s*(?=<)/g, '').split(cuts(separators, false))) {
    const named = [...piece.matchAll(/<([^<>]*)>/g)].map((match) => match[1] ?? '');
    const parts = named.length > 0 ? named : separators.includes(' ') ? piece.split(/\s+/) : [piece];
    for (const part of parts) {
      const value = part.trim();
      if (value) values.push(value);
    }
  }
  return values;
}

/** Typed text so far: what comes before its last separator is done and becomes chips; the rest keeps typing. */
export function splitDraft(
  text: string,
  separators: readonly string[] = SEPARATORS,
): { readonly done: string; readonly rest: string } {
  const cut = cuts(separators, true);
  for (let at = text.length - 1; at >= 0; at--) {
    if (cut.test(text.charAt(at))) return { done: text.slice(0, at), rest: text.slice(at + 1) };
  }
  return { done: '', rest: text };
}

/**
 * The values with the added ones after them, each value once, compared without case. When nothing is new it hands
 * back the same list, so callers can tell there was no change.
 */
export function addValues(values: readonly string[], added: readonly string[]): readonly string[] {
  const seen = new Set(values.map((value) => value.toLowerCase()));
  const next = [...values];
  for (const value of added) {
    const key = value.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    next.push(value);
  }
  return next.length === values.length ? values : next;
}

/** Where a chip, the input or the field itself sits, from the field's padding corner, and its size. */
export interface Spot {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
}

const ITEM = '.cz-chip-input-item';

/** The chips in the field, leaving out those on their way out, and its input. */
const partsOf = (root: HTMLElement): HTMLElement[] => [
  ...root.querySelectorAll<HTMLElement>(`:scope > ${ITEM}:not([data-leaving]), :scope > input:not([type="hidden"])`),
];

const slides = new WeakMap<HTMLElement, Animation>();
const heights = new WeakMap<HTMLElement, { readonly animation: Animation; readonly to: number }>();

/**
 * Where the field, each chip and the input are: as drawn, with motion under way included, or with `drawn` false
 * where they come to rest. Taken just before a change, it is what `settle` moves them from.
 */
export function measure(root: HTMLElement, drawn = true): Map<HTMLElement, Spot> {
  const growing = heights.get(root);
  const height = !drawn && growing?.animation.playState === 'running' ? growing.to : root.offsetHeight;
  const spots = new Map<HTMLElement, Spot>([[root, { x: 0, y: 0, width: root.offsetWidth, height }]]);
  for (const part of partsOf(root)) {
    const [dx = 0, dy = 0] = drawn
      ? getComputedStyle(part)
          .translate.split(' ')
          .map((length) => Number.parseFloat(length) || 0)
      : [];
    spots.set(part, {
      x: part.offsetLeft + dx,
      y: part.offsetTop + dy,
      width: part.offsetWidth,
      height: part.offsetHeight,
    });
  }
  return spots;
}

/** A chip that is gone stays where it was, out of the flow, and shrinks away; then it is removed. */
function leave(root: HTMLElement, chip: HTMLElement, spot: Spot): void {
  for (const animation of chip.getAnimations()) animation.cancel();
  chip.setAttribute('data-leaving', '');
  chip.setAttribute('aria-hidden', 'true');
  chip.inert = true;
  // It no longer goes with a form.
  for (const field of chip.querySelectorAll('input')) field.remove();
  chip.style.left = `${spot.x}px`;
  chip.style.top = `${spot.y}px`;
  chip.style.width = `${spot.width}px`;
  chip.style.height = `${spot.height}px`;
  root.append(chip);
  const gone = (): void => chip.remove();
  chip
    .animate({ opacity: [1, 0], scale: [1, 0.6] }, { ...springEasing(SPRING.snappy), fill: 'forwards' })
    .finished.then(gone, gone);
}

/** A new chip pops in from the side its text was typed on. A pasted list arrives one after another. */
function arrive(chip: HTMLElement, index: number, quiet: boolean): void {
  if (quiet) {
    chip.animate({ opacity: [0, 1] }, { duration: 120, easing: EASE_OUT });
    return;
  }
  const delay = Math.min(index, 8) * 30;
  chip.animate({ opacity: [0, 1] }, { duration: 180, easing: EASE_OUT, delay, fill: 'backwards' });
  chip.animate({ scale: [0.5, 1] }, { ...springEasing(SPRING.lively), delay, fill: 'backwards' });
}

/** A chip or the input that has moved slides from where it was drawn to where it now rests. True when it moved. */
function slide(part: HTMLElement, spot: Spot): boolean {
  const dx = spot.x - part.offsetLeft;
  const dy = spot.y - part.offsetTop;
  if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) return false;
  slides.get(part)?.cancel();
  slides.set(part, part.animate({ translate: [`${dx}px ${dy}px`, '0 0'] }, springEasing(SPRING.smooth)));
  return true;
}

/**
 * The field grows or shrinks to its new rows on the same spring, so what follows it on the page never jumps. It clips
 * what it holds meanwhile, so a row slides into view as it opens.
 */
function grow(root: HTMLElement, from: number): void {
  heights.get(root)?.animation.cancel();
  const to = root.offsetHeight;
  if (Math.abs(from - to) < 0.5) {
    root.removeAttribute('data-growing');
    return;
  }
  root.setAttribute('data-growing', '');
  const animation = root.animate({ height: [`${from}px`, `${to}px`] }, springEasing(SPRING.smooth));
  heights.set(root, { animation, to });
  animation.finished.then(
    () => root.removeAttribute('data-growing'),
    () => {},
  );
}

/**
 * Moves a field from `before` (from `measure`) to how it lies now. New chips pop in, chips that are gone shrink away
 * where they were, the rest and the input slide to their new places, and the field grows or shrinks to its rows, all
 * on Crumza's springs. With less motion new chips only fade in and the rest land at once.
 */
export function settle(root: HTMLElement, before: ReadonlyMap<HTMLElement, Spot>): void {
  const quiet = calm(root);
  let changed = false;
  for (const [part, spot] of before) {
    if (part === root || part.parentElement === root || !part.matches(ITEM)) continue;
    changed = true;
    if (!quiet) leave(root, part, spot);
  }
  let arriving = 0;
  for (const part of partsOf(root)) {
    const spot = before.get(part);
    if (!spot) {
      if (part.matches(ITEM)) arrive(part, arriving++, quiet);
      changed = true;
    } else if (!quiet && slide(part, spot)) changed = true;
  }
  const height = before.get(root)?.height;
  if (changed && !quiet && height !== undefined) grow(root, height);
}
