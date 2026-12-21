import { composing } from './keys.ts';
import { type Disposer, uniqueId } from './motion/env.ts';
import { toastParent, topModal } from './overlays.ts';

export const noop: Disposer = () => {};

/** The nearest ancestor of an event target that matches `selector`. */
export function closest<T extends Element = HTMLElement>(target: EventTarget | null, selector: string): T | null {
  return target instanceof Element ? target.closest<T>(selector) : null;
}

/** Dispatches a bubbling custom event, such as `cz:select`, for apps to follow. */
export function emit<T>(target: EventTarget, type: string, detail: T): void {
  target.dispatchEvent(new CustomEvent<T>(type, { bubbles: true, detail }));
}

/** The visible label of an item: its own text, without key hints, captions or hidden decoration. */
export function labelOf(item: Element): string {
  let text = '';
  for (const node of item.childNodes) {
    if (node.nodeType === 3) text += node.textContent ?? '';
    else if (node instanceof Element && !node.matches('.cz-menu-hint, .cz-kbd, svg, [aria-hidden="true"]')) {
      text += node.textContent ?? '';
    }
  }
  return text.replace(/\s+/g, ' ').trim();
}

const warned = new Set<string>();

/**
 * The words a part shows or reads out, from its markup, so the kit's code holds no English and every page speaks its
 * own language. The convention: each string a behaviour needs sits on the part's root as `data-label-<name>`, written
 * by the page in its language (`<div class="cz-findbar" data-label-empty="No results">`), and the React component
 * takes the same strings in a `labels` prop. `{key}` in the words is filled from `values`
 * (`data-label-count="{n} of {total}"`). Missing, it warns once on the console, naming the part and the attribute to
 * add, and returns an empty string.
 */
export function label(root: Element, name: string, values?: Readonly<Record<string, string | number>>): string {
  const attribute = `data-label-${name}`;
  const words = root.getAttribute(attribute);
  if (words === null) {
    const part = root
      .getAttribute('class')
      ?.split(/\s+/)
      .find((token) => token.startsWith('cz-'));
    const where = part ? `.${part}` : `<${root.localName}>`;
    if (!warned.has(`${where} ${attribute}`)) {
      warned.add(`${where} ${attribute}`);
      console.warn(`Crumza: ${where} needs ${attribute}, with the words it shows or reads out in the page's language.`);
    }
    return '';
  }
  if (!values) return words;
  return words.replace(/\{(\w+)\}/g, (all, key: string) => (Object.hasOwn(values, key) ? String(values[key]) : all));
}

/** True on a right-to-left page or subtree. */
export const rtl = (element: Element): boolean => getComputedStyle(element).direction === 'rtl';

/** One disposer for many, run in reverse order of setup. */
export function combine(disposers: Disposer[]): Disposer {
  return () => {
    for (const dispose of disposers.splice(0).reverse()) dispose();
  };
}

/**
 * What a behaviour changed in the page, and the disposer that puts it all back. Calling it restores every attribute,
 * inline style and class to what it was before the first change, takes out the nodes the behaviour made, and puts
 * back the nodes it moved, newest first. After that the recorder changes nothing, so a timer or a frame that fires
 * late cannot leave state behind. Recorders share what they found: two that change the same attribute, style or class
 * of one element end at the original however they are disposed, and the one still recording keeps what it set.
 */
export interface Tracker extends Disposer {
  /** Sets an attribute (`''` for a boolean one), or removes it with null. */
  attr(element: Element, name: string, value: string | null): void;
  /**
   * Sets an inline style property, custom properties too, by its CSS name (`min-inline-size`); null removes it.
   * `!important` goes in `priority`, never in the value, where the browser would ignore the whole declaration.
   */
  style(element: Element, property: string, value: string | null, priority?: '' | 'important'): void;
  /** Adds a class (true), removes it (false), or flips it; returns whether it is there now, as classList.toggle. */
  toggle(element: Element, name: string, force?: boolean): boolean;
  /** Notes a node the behaviour made: it leaves the page on dispose. Returns the node. */
  made<T extends ChildNode>(node: T): T;
  /**
   * Moves a node into `parent` before `before` (null: at the end), or out of the page with a null parent. On dispose
   * it goes back before its old next sibling, or after its old previous one when that has left, else where it was
   * first or last, and at its old parent's start when both have left.
   */
  place(node: ChildNode, parent: ParentNode | null, before?: Node | null): void;
}

type Undo = () => void;

const styleOf = (element: Element): CSSStyleDeclaration | undefined =>
  (element as Element & Partial<ElementCSSInlineStyle>).style;

/** One recorder's hold on one attribute, style property or class, and how to put back what it found. */
interface Hold {
  readonly owner: object;
  restore: Undo;
}

// Every recorder's holds, per element and per thing it changed, oldest first, shared by every recorder on the page: a
// recorder that leaves from the middle hands what it found to the one above it, and the last one puts it back.
const holds = new WeakMap<Element, Map<string, Hold[]>>();

// Whether an element had a style or class attribute before any recorder touched one, and how many holds lean on that:
// an attribute it did not have goes again once the last hold is let go and it is empty.
const present = new WeakMap<Element, Map<'style' | 'class', { readonly had: boolean; holds: number }>>();

/**
 * Takes `owner`'s hold on `key` of `element`, once, and returns how to let it go; null when the owner holds it
 * already. `find` reads what is there now and returns how to put it back.
 */
function hold(
  element: Element,
  key: string,
  owner: object,
  find: () => Undo,
  attribute?: 'style' | 'class',
): Undo | null {
  const map = holds.get(element) ?? new Map<string, Hold[]>();
  holds.set(element, map);
  const list = map.get(key) ?? [];
  map.set(key, list);
  if (list.some((one) => one.owner === owner)) return null;
  const marks = present.get(element) ?? new Map<'style' | 'class', { readonly had: boolean; holds: number }>();
  if (attribute) {
    present.set(element, marks);
    const mark = marks.get(attribute) ?? { had: element.hasAttribute(attribute), holds: 0 };
    mark.holds += 1;
    marks.set(attribute, mark);
  }
  const mine: Hold = { owner, restore: find() };
  list.push(mine);
  return () => {
    const at = list.indexOf(mine);
    if (at < 0) return;
    const above = list[at + 1];
    if (above) above.restore = mine.restore;
    else mine.restore();
    list.splice(at, 1);
    if (list.length === 0 && map.get(key) === list) map.delete(key);
    const mark = attribute ? marks.get(attribute) : undefined;
    if (!attribute || !mark) return;
    mark.holds -= 1;
    if (mark.holds > 0) return;
    marks.delete(attribute);
    if (!mark.had && element.getAttribute(attribute)?.trim() === '') element.removeAttribute(attribute);
  };
}

/**
 * After `owner`, which held `key` already, wrote it again: the hold above it, if any, now puts back what `find` reads,
 * the owner's new value, so the owner keeps what it set last once the one above lets go.
 */
function handOver(element: Element, key: string, owner: object, find: () => Undo): void {
  const list = holds.get(element)?.get(key) ?? [];
  const at = list.findIndex((one) => one.owner === owner);
  const above = at < 0 ? undefined : list[at + 1];
  if (above) above.restore = find();
}

/**
 * Starts a recorder for what a behaviour changes: route every attribute, inline style, class and node it sets
 * through it, and its disposer restores the originals. With a `signal`, aborting it disposes too, so a behaviour that
 * already returns `() => controller.abort()` needs nothing else; or pass the recorder to `combine()`.
 *
 * ```ts
 * const controller = new AbortController();
 * const t = track(controller.signal);
 * t.attr(trigger, 'aria-expanded', 'false');
 * t.style(list, 'min-inline-size', `${width}px`);
 * t.made(root.appendChild(document.createElement('span')));
 * return () => controller.abort();
 * ```
 */
export function track(signal?: AbortSignal): Tracker {
  const undo: Undo[] = [];
  const owner = {};
  const seen = new WeakSet<object>();
  let done = false;
  // Takes the hold before a write, and returns what to run after it: a write to a key this recorder held already is
  // handed to the hold above it.
  const keep = (element: Element, key: string, find: () => Undo, attribute?: 'style' | 'class'): (() => void) => {
    const release = hold(element, key, owner, find, attribute);
    if (!release) return () => handOver(element, key, owner, find);
    undo.push(release);
    return () => {};
  };
  // A node keeps the first record of where it was: later moves by this recorder go back there too.
  const first = (node: object, record: () => Undo): void => {
    if (seen.has(node)) return;
    seen.add(node);
    undo.push(record());
  };
  const attributeBack = (element: Element, name: string, value: string | null): void => {
    if (value === null) element.removeAttribute(name);
    else element.setAttribute(name, value);
  };

  const dispose = (() => {
    if (done) return;
    done = true;
    for (const step of undo.splice(0).reverse()) step();
  }) as Tracker;
  dispose.attr = (element, name, value) => {
    if (done) return;
    const after = keep(element, `attr ${name}`, () => {
      const old = element.getAttribute(name);
      return () => attributeBack(element, name, old);
    });
    attributeBack(element, name, value);
    after();
  };
  dispose.style = (element, property, value, priority = '') => {
    const style = styleOf(element);
    if (done || !style) return;
    const after = keep(
      element,
      `style ${property}`,
      () => {
        const old = style.getPropertyValue(property);
        const was = style.getPropertyPriority(property);
        return () => {
          if (old) style.setProperty(property, old, was);
          else style.removeProperty(property);
        };
      },
      'style',
    );
    if (value === null) style.removeProperty(property);
    else style.setProperty(property, value, priority);
    after();
  };
  dispose.toggle = (element, name, force) => {
    if (done) return element.classList.contains(name);
    const after = keep(
      element,
      `class ${name}`,
      () => {
        const was = element.classList.contains(name);
        return () => element.classList.toggle(name, was);
      },
      'class',
    );
    const on = element.classList.toggle(name, force);
    after();
    return on;
  };
  dispose.made = (node) => {
    if (done) node.remove();
    else first(node, () => () => node.remove());
    return node;
  };
  dispose.place = (node, parent, before = null) => {
    if (done) return;
    first(node, () => {
      const home = node.parentNode;
      const next = node.nextSibling;
      const previous = node.previousSibling;
      return () => {
        if (!home) node.remove();
        else if (next?.parentNode === home) home.insertBefore(node, next);
        else if (previous?.parentNode === home) home.insertBefore(node, previous.nextSibling);
        else home.insertBefore(node, previous && !next ? null : home.firstChild);
      };
    });
    if (parent) parent.insertBefore(node, before);
    else node.remove();
  };
  if (signal?.aborted) dispose();
  else signal?.addEventListener('abort', dispose, { once: true });
  return dispose;
}

/**
 * True where CSS anchor positioning works as the styles write it; elsewhere overlays are placed by script. Chrome 125 to
 * 128 know anchor-name but not position-area, so both are asked.
 */
export const anchors = (): boolean =>
  typeof CSS !== 'undefined' && CSS.supports('anchor-name: --a') && CSS.supports('position-area: top');

// The anchor names this copy of the kit gave, with how many floating elements use each.
const named = new WeakMap<Element, { readonly name: string; users: number }>();

/**
 * Ties a floating element to its anchor with a unique anchor name, so several on a page never mix, and returns a
 * disposer that unties it. A name the anchor already had, inline or from a stylesheet, is kept (the first, when it
 * has a list); one given here goes when its last user lets go. Where anchor positioning does not work, script places
 * the element and nothing is tied.
 */
export function anchor(target: HTMLElement, floating: HTMLElement): Disposer {
  // A tie would only be read by anchor positioning. Chrome 125 knows position-anchor without position-area, and a tied
  // popup that script placed hangs or crashes its tab as it leaves the top layer.
  if (!anchors()) return noop;
  let name = target.style.getPropertyValue('anchor-name');
  if (!name) {
    const sheet = getComputedStyle(target).getPropertyValue('anchor-name').trim();
    if (sheet && sheet !== 'none') name = sheet.split(',')[0]?.trim() ?? '';
  }
  let ours = named.get(target);
  if (ours && ours.name === name) ours.users += 1;
  else if (name) ours = undefined;
  else {
    name = uniqueId('--cz-anchor');
    target.style.setProperty('anchor-name', name);
    ours = { name, users: 1 };
    named.set(target, ours);
  }
  const before = floating.style.getPropertyValue('position-anchor');
  floating.style.setProperty('position-anchor', name);
  let done = false;
  return () => {
    if (done) return;
    done = true;
    if (floating.style.getPropertyValue('position-anchor') === name) {
      if (before) floating.style.setProperty('position-anchor', before);
      else floating.style.removeProperty('position-anchor');
    }
    if (!ours) return;
    ours.users -= 1;
    if (ours.users > 0 || named.get(target) !== ours) return;
    named.delete(target);
    if (target.style.getPropertyValue('anchor-name') === ours.name) target.style.removeProperty('anchor-name');
  };
}

/** A box on screen, as getBoundingClientRect gives it. */
export interface Box {
  readonly top: number;
  readonly right: number;
  readonly bottom: number;
  readonly left: number;
}

/** The side of its anchor a floating box goes on. */
export type Side = 'below' | 'above';
/** The edge of its anchor a floating box lines up with: the inline start, the centre or the inline end. */
export type Align = 'start' | 'center' | 'end';

export interface PlaceOptions {
  /** Space between the anchor and the floating box. Default 4. */
  readonly gap?: number;
  /** A right-to-left page: the inline start is the anchor's right edge. */
  readonly rtl?: boolean;
  /** Space kept clear at the edges of the viewport. Default 8. */
  readonly margin?: number;
  /** The side of the anchor it goes on where it fits; it flips to the other side where that fits instead. Default below. */
  readonly side?: Side;
  /** The anchor's edge it lines up with: its inline start, its centre or its inline end. Default start. */
  readonly align?: Align;
}

/**
 * Where a floating box of `width` by `height` goes in a viewport of `view` size, against `anchor`: on the side asked
 * for (below by default) where it fits, else on the other side where that fits, else on the roomier side; lined up
 * with the anchor's inline start, centre or inline end; always inside the viewport. Pure, so the script fallback and
 * its tests agree.
 */
export function placement(
  anchor: Box,
  width: number,
  height: number,
  view: { readonly width: number; readonly height: number },
  options: PlaceOptions = {},
): { top: number; left: number; above: boolean } {
  const { gap = 4, rtl: rightToLeft = false, margin = 8, side = 'below', align = 'start' } = options;
  const clamp = (value: number, size: number, room: number): number =>
    Math.max(margin, Math.min(value, room - size - margin));
  const below = anchor.bottom + gap;
  const over = anchor.top - gap - height;
  const fitsBelow = below + height <= view.height - margin;
  const fitsAbove = over >= margin;
  const roomAbove = anchor.top;
  const roomBelow = view.height - anchor.bottom;
  const above =
    side === 'above'
      ? fitsAbove || (!fitsBelow && roomAbove >= roomBelow)
      : !fitsBelow && (fitsAbove || roomAbove > roomBelow);
  // The anchor's edges by reading direction: its start is its right edge on a right-to-left page.
  const start = rightToLeft ? anchor.right - width : anchor.left;
  const end = rightToLeft ? anchor.left : anchor.right - width;
  const left = align === 'center' ? (anchor.left + anchor.right - width) / 2 : align === 'end' ? end : start;
  return { top: clamp(above ? over : below, height, view.height), left: clamp(left, width, view.width), above };
}

// The inline styles script placement writes, margin by its sides, so a page's own margin-top comes back on its own.
const PLACING = [
  'position',
  'top',
  'left',
  'margin-top',
  'margin-right',
  'margin-bottom',
  'margin-left',
  'position-anchor',
] as const;

interface Unplaced {
  readonly had: boolean;
  readonly styles: readonly (readonly [property: string, value: string, priority: string])[];
  /** Counts placements, so a restore that waits for a fade stands down when the element is placed again. */
  turn: number;
}

// What each floating element had inline before script first placed it, until unplace() puts it back.
const unplaced = new WeakMap<HTMLElement, Unplaced>();

function placeAt(floating: HTMLElement, top: number, left: number): void {
  const style = floating.style;
  let before = unplaced.get(floating);
  if (!before) {
    const styles = PLACING.map(
      (property) => [property, style.getPropertyValue(property), style.getPropertyPriority(property)] as const,
    );
    before = { had: floating.hasAttribute('style'), styles, turn: 0 };
    unplaced.set(floating, before);
  }
  before.turn += 1;
  style.setProperty('position', 'fixed');
  style.setProperty('margin', '0');
  style.setProperty('top', `${top}px`);
  style.setProperty('left', `${left}px`);
  // Chrome 125 knows position-anchor but not position-area, and its tab hangs or crashes when a popup tied to an anchor,
  // as a page's own markup may tie it, fades out of the top layer placed by these insets. Script places it here, so
  // the tie is let go until it is unplaced.
  style.setProperty('position-anchor', 'initial');
}

/**
 * Puts back the inline position, margin, top and left a floating element had before placeBelow or placeBeside first
 * placed it; nothing where they never did. An element still fading out, as a closing popover does, keeps its place
 * until the fade ends, unless it is placed again first. `follow()` calls it as it stops following.
 */
export function unplace(floating: HTMLElement): void {
  const before = unplaced.get(floating);
  if (!before) return;
  const turn = before.turn;
  const restore = (): void => {
    if (unplaced.get(floating) !== before || before.turn !== turn) return;
    unplaced.delete(floating);
    for (const [property, value, priority] of before.styles) {
      if (value) floating.style.setProperty(property, value, priority);
      else floating.style.removeProperty(property);
    }
    if (!before.had && floating.getAttribute('style')?.trim() === '') floating.removeAttribute('style');
  };
  const fading = floating.isConnected
    ? floating.getAnimations().filter((animation) => animation.playState === 'running')
    : [];
  if (fading.length === 0) restore();
  else void Promise.allSettled(fading.map((animation) => animation.finished)).then(restore);
}

/**
 * Places a floating element under its anchor by script, for browsers without anchor positioning: above it instead
 * where there is no room below, and always inside the viewport. It lines up with the anchor's inline start, so on a
 * right-to-left page it hangs from the right edge. `options` asks for another side or edge (`side: 'above'`,
 * `align: 'center'` or `'end'`), or another gap; a number is the gap alone. It writes the element's inline position,
 * margin, top and left, which `unplace()` puts back. Returns the side it took, or null where CSS places it.
 */
export function placeBelow(
  target: Element,
  floating: HTMLElement,
  options: number | Omit<PlaceOptions, 'rtl'> = {},
): 'below' | 'above' | null {
  if (anchors()) return null;
  const asked = typeof options === 'number' ? { gap: options } : options;
  const { top, left, above } = placement(
    target.getBoundingClientRect(),
    floating.offsetWidth,
    floating.offsetHeight,
    { width: innerWidth, height: innerHeight },
    { ...asked, rtl: rtl(target) },
  );
  placeAt(floating, top, left);
  return above ? 'above' : 'below';
}

/**
 * Keeps a popup that script places (placeBelow, placeBeside or your own `place`) with its anchor while it is open:
 * placed now, then again at most once a frame when the page or any scroller scrolls, the window resizes, or either
 * box changes size. Call it as the popup opens and its disposer as it closes; the disposer also puts back what
 * placeBelow and placeBeside wrote (`unplace()`). Where CSS anchor positioning works the styles keep the popup there,
 * and this does nothing.
 */
export function follow(
  target: Element,
  popup: HTMLElement,
  place: (target: Element, popup: HTMLElement) => unknown = placeBelow,
): Disposer {
  if (anchors()) return noop;
  place(target, popup);
  const controller = new AbortController();
  const { signal } = controller;
  let frame = 0;
  const again = (event?: Event): void => {
    // A list scrolling inside the popup moves nothing.
    if (frame || (event?.target instanceof Node && popup.contains(event.target))) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      if (target.isConnected && popup.isConnected) place(target, popup);
    });
  };
  window.addEventListener('scroll', again, { capture: true, passive: true, signal });
  window.addEventListener('resize', again, { passive: true, signal });
  const sizes = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(() => again());
  sizes?.observe(target);
  sizes?.observe(popup);
  return () => {
    controller.abort();
    sizes?.disconnect();
    cancelAnimationFrame(frame);
    frame = 0;
    unplace(popup);
  };
}

/**
 * Places a floating element beside its anchor by script, for browsers without anchor positioning: after the anchor's
 * inline end, or before its start where there is no room, its top `lift` pixels above the anchor's. It writes the
 * element's inline position, margin, top and left, which `unplace()` puts back.
 */
export function placeBeside(target: Element, floating: HTMLElement, lift = 4): void {
  if (anchors()) return;
  const rect = target.getBoundingClientRect();
  const width = floating.offsetWidth;
  const height = floating.offsetHeight;
  const after = rtl(target) ? rect.left - width : rect.right;
  const before = rtl(target) ? rect.right : rect.left - width;
  const fits = (left: number): boolean => left >= 8 && left + width <= innerWidth - 8;
  const left = fits(after) ? after : before;
  placeAt(
    floating,
    Math.max(8, Math.min(rect.top - lift, innerHeight - height - 8)),
    Math.max(8, Math.min(left, innerWidth - width - 8)),
  );
}

/** The nearest ancestor that scrolls on its own (overflow auto or scroll), or null. */
export function scroller(element: Element): HTMLElement | null {
  for (let node = element.parentElement; node && node !== document.body; node = node.parentElement) {
    const { overflowX, overflowY } = getComputedStyle(node);
    if (/(auto|scroll)/.test(overflowX + overflowY)) return node;
  }
  return null;
}

/**
 * Scrolls `element` into view inside one container only (its nearest scroller by default), unlike scrollIntoView,
 * which also scrolls every ancestor up to the page. `margin` keeps room for sticky headers: at the top, and at the
 * container's inline start (its right edge on a right-to-left page).
 */
export function reveal(
  element: Element,
  container: HTMLElement | null = scroller(element),
  margin: { top?: number; start?: number } = {},
): void {
  if (!container) return;
  const box = element.getBoundingClientRect();
  const view = container.getBoundingClientRect();
  const top = margin.top ?? 0;
  const start = margin.start ?? 0;
  const [left, right] = rtl(container) ? [0, start] : [start, 0];
  if (box.top < view.top + top) container.scrollTop -= view.top + top - box.top;
  else if (box.bottom > view.bottom) container.scrollTop += box.bottom - view.bottom;
  if (box.left < view.left + left) container.scrollLeft -= view.left + left - box.left;
  else if (box.right > view.right - right) container.scrollLeft += box.right - (view.right - right);
}

/**
 * The corner a floating element grows from: top or bottom by the side of `target` it opens on where there is `room`,
 * and the edge it lines up with. Below its start, unless told otherwise.
 */
export function origin(target: Element, room: number, side: Side = 'below', align: Align = 'start'): string {
  const rect = target.getBoundingClientRect();
  const below = side === 'below' ? rect.bottom + room < innerHeight : rect.top - room < 0;
  const edge = align === 'center' ? 'center' : (align === 'end') === rtl(target) ? 'left' : 'right';
  return `${below ? 'top' : 'bottom'} ${edge}`;
}

/** The button inside `root` that opens `popover`, naming it in `popovertarget`; null when there is none. */
export const openerOf = (popover: Element, root: ParentNode = document): HTMLElement | null =>
  popover.id ? root.querySelector<HTMLElement>(`[popovertarget="${CSS.escape(popover.id)}"]`) : null;

interface CommandEventLike extends Event {
  readonly command: string;
  readonly source: Element | null;
}

/** True where `commandfor` buttons open and close dialogs natively. */
export const invokers = (): boolean =>
  typeof HTMLButtonElement !== 'undefined' && 'commandForElement' in HTMLButtonElement.prototype;

/**
 * Calls `handle` for invoker commands aimed at `target` (`<button commandfor="id" command="show-modal">`), natively
 * where browsers support invoker commands and by a click listener elsewhere. When `handle` returns true the command
 * is used up: the browser's own action does not follow, and on browsers without invoker commands a button inside a
 * form does not also send it.
 */
export function onCommand(
  target: HTMLElement,
  handle: (command: string, source: Element | null) => boolean,
  signal: AbortSignal,
): void {
  target.addEventListener(
    'command',
    (event) => {
      const { command, source } = event as CommandEventLike;
      if (handle(command, source)) event.preventDefault();
    },
    { signal },
  );
  if (invokers() || !target.id) return;
  document.addEventListener(
    'click',
    (event) => {
      const button = closest(event.target, `[commandfor="${CSS.escape(target.id)}"]`);
      if (button && handle(button.getAttribute('command') ?? '', button)) event.preventDefault();
    },
    { signal },
  );
}

/** True when a click landed outside the element's box, as on a dialog's backdrop. */
export function outside(element: Element, event: MouseEvent): boolean {
  const rect = element.getBoundingClientRect();
  return (
    event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom
  );
}

/**
 * Runs `dismiss` on a click on a modal dialog's backdrop: one that began and ended there. A drag that starts inside,
 * such as selecting text in a field, and is let go over the backdrop does not count.
 */
export function onBackdrop(dialog: HTMLDialogElement, dismiss: () => void, signal: AbortSignal): void {
  let pressed = false;
  dialog.addEventListener(
    'pointerdown',
    (event) => {
      pressed = event.target === dialog && outside(dialog, event);
    },
    { signal },
  );
  dialog.addEventListener(
    'click',
    (event) => {
      if (pressed && event.target === dialog && outside(dialog, event)) dismiss();
      pressed = false;
    },
    { signal },
  );
}

/** How a modal dialog answers when it is asked to open or close. */
export interface ModalRequests {
  /** Opens it, out of `source` when a button asked. */
  readonly open: (source: Element | null) => void;
  /** Closes it, leaving `value` as its return value: `cancel` when Escape or a click on the backdrop asked. */
  readonly close: (value?: string) => void;
  /** Whether Escape, a click on the backdrop and a request to close may close it. */
  readonly dismissable: () => boolean;
}

/**
 * Hears every way a modal dialog is asked to open or close: buttons with `commandfor` and `command`, Escape, and a
 * click on its backdrop. The cancel of something inside it, such as a file picker closed with no file, is not its own.
 *
 * While it may not be dismissed, Escape is held at the key when it is the dialog's own: it is the modal on top, and no
 * popover the browser closes on Escape is open over it. A refused cancel event is not enough: Chrome lets a page
 * refuse only the first close request after a press, so a second Escape would close the dialog through a cancel event
 * that cannot be refused, while an Escape whose keydown is refused sends no close request at all.
 */
export function onModalRequest(dialog: HTMLDialogElement, requests: ModalRequests, signal: AbortSignal): void {
  const { open, close, dismissable } = requests;
  const dismiss = (): void => {
    if (dismissable()) close('cancel');
  };
  onCommand(
    dialog,
    (command, source) => {
      if (command === 'show-modal') open(source);
      else if (command === 'close') close();
      else if (command === 'request-close') {
        if (dismissable()) close();
      } else return false;
      return true;
    },
    signal,
  );
  dialog.addEventListener(
    'cancel',
    (event) => {
      if (event.target !== dialog) return;
      event.preventDefault();
      dismiss();
    },
    { signal },
  );
  window.addEventListener(
    'keydown',
    (event) => {
      if (event.key !== 'Escape' || event.defaultPrevented || composing(event) || dismissable()) return;
      if (topModal() !== dialog || document.querySelector(':popover-open:not([popover="manual"])')) return;
      event.preventDefault();
    },
    { signal },
  );
  onBackdrop(dialog, dismiss, signal);
}

/** What `cz:select` carries: the chosen element, its `data-value` (or label) and its visible label. */
export interface SelectDetail {
  readonly item: HTMLElement;
  readonly value: string;
  readonly label: string;
}

export const selectDetail = (item: HTMLElement): SelectDetail => {
  const label = labelOf(item);
  return { item, value: item.dataset.value ?? label, label };
};

/**
 * Copies text, and says whether it did. Where a page may not use the clipboard (plain http), a hidden field holds the
 * text, selected, for the copy command, and focus goes back where it was; that is false when the field could not
 * take the selection or the browser refused the command.
 */
export async function toClipboard(value: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(value);
    return true;
  } catch {
    const previous = document.activeElement;
    const area = document.createElement('textarea');
    area.value = value;
    area.readOnly = true;
    area.className = 'cz-sr';
    // Inside a modal dialog everything else is inert: a field there could not take focus or a selection.
    toastParent(document.body).append(area);
    area.focus({ preventScroll: true });
    area.select();
    // The copy command copies the page's selection, which is this text only while the field has it.
    // The field's own value, since a field turns each CRLF into one line break and so can be shorter than the text.
    const selected =
      document.activeElement === area && area.selectionStart === 0 && area.selectionEnd === area.value.length;
    let done = false;
    try {
      done = selected && document.execCommand('copy');
    } catch {
      done = false;
    }
    area.remove();
    if (previous instanceof HTMLElement || previous instanceof SVGElement) previous.focus({ preventScroll: true });
    return done;
  }
}
