import { type Disposer, uniqueId } from './motion/env.ts';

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
  return words.replace(/\{(\w+)\}/g, (all, key: string) => (key in values ? String(values[key]) : all));
}

/**
 * True while a key press belongs to an input method (Japanese, Chinese, Korean and others) composing text: its Enter
 * commits the text and must not also pick an item or send. Safari reports such an Enter with keyCode 229 only.
 */
export const composing = (event: KeyboardEvent): boolean => event.isComposing || event.keyCode === 229;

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
 * late cannot leave state behind.
 */
export interface Tracker extends Disposer {
  /** Sets an attribute (`''` for a boolean one), or removes it with null. */
  attr(element: Element, name: string, value: string | null): void;
  /** Sets an inline style property, custom properties too, by its CSS name (`min-inline-size`); null removes it. */
  style(element: Element, property: string, value: string | null): void;
  /** Adds a class (true), removes it (false), or flips it; returns whether it is there now, as classList.toggle. */
  toggle(element: Element, name: string, force?: boolean): boolean;
  /** Notes a node the behaviour made: it leaves the page on dispose. Returns the node. */
  made<T extends ChildNode>(node: T): T;
  /** Moves a node into `parent` before `before` (null: at the end), or out of the page with a null parent. */
  place(node: ChildNode, parent: ParentNode | null, before?: Node | null): void;
}

type Undo = () => void;

const styleOf = (element: Element): CSSStyleDeclaration | undefined =>
  (element as Element & Partial<ElementCSSInlineStyle>).style;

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
  const seen = new WeakMap<object, Set<string>>();
  let done = false;
  // Records the original of one thing, once: later changes to the same thing keep the first original.
  const first = (target: object, key: string, record: () => Undo): void => {
    const keys = seen.get(target) ?? new Set<string>();
    if (keys.has(key)) return;
    seen.set(target, keys.add(key));
    undo.push(record());
  };
  const attributeBack = (element: Element, name: string, value: string | null): void => {
    if (value === null) element.removeAttribute(name);
    else element.setAttribute(name, value);
  };
  // A style or class attribute the element did not have goes again once it is empty.
  const emptied = (element: Element, name: string, had: boolean): void => {
    if (!had && element.getAttribute(name)?.trim() === '') element.removeAttribute(name);
  };

  const dispose = (() => {
    if (done) return;
    done = true;
    for (const step of undo.splice(0).reverse()) step();
  }) as Tracker;
  dispose.attr = (element, name, value) => {
    if (done) return;
    first(element, `attr ${name}`, () => {
      const old = element.getAttribute(name);
      return () => attributeBack(element, name, old);
    });
    attributeBack(element, name, value);
  };
  dispose.style = (element, property, value) => {
    const style = styleOf(element);
    if (done || !style) return;
    first(element, `style ${property}`, () => {
      const had = element.hasAttribute('style');
      const old = style.getPropertyValue(property);
      const priority = style.getPropertyPriority(property);
      return () => {
        if (old) style.setProperty(property, old, priority);
        else style.removeProperty(property);
        emptied(element, 'style', had);
      };
    });
    if (value === null) style.removeProperty(property);
    else style.setProperty(property, value);
  };
  dispose.toggle = (element, name, force) => {
    if (done) return element.classList.contains(name);
    first(element, `class ${name}`, () => {
      const had = element.hasAttribute('class');
      const was = element.classList.contains(name);
      return () => {
        element.classList.toggle(name, was);
        emptied(element, 'class', had);
      };
    });
    return element.classList.toggle(name, force);
  };
  dispose.made = (node) => {
    if (done) node.remove();
    else first(node, 'node', () => () => node.remove());
    return node;
  };
  dispose.place = (node, parent, before = null) => {
    if (done) return;
    first(node, 'node', () => {
      const home = node.parentNode;
      const next = node.nextSibling;
      return () => {
        if (!home) node.remove();
        else home.insertBefore(node, next?.parentNode === home ? next : null);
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
 * disposer that unties it. A name the anchor already had is kept; one given here goes when its last user lets go.
 */
export function anchor(target: HTMLElement, floating: HTMLElement): Disposer {
  let name = target.style.getPropertyValue('anchor-name');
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

export interface PlaceOptions {
  /** Space between the anchor and the floating box. Default 4. */
  readonly gap?: number;
  /** Hang from the anchor's right edge, as on a right-to-left page. */
  readonly rtl?: boolean;
  /** Space kept clear at the edges of the viewport. Default 8. */
  readonly margin?: number;
}

/**
 * Where a floating box of `width` by `height` goes in a viewport of `view` size, against `anchor`: below it where it
 * fits, else above it where that fits, else on the roomier side; always inside the viewport, lined up with the
 * anchor's inline start. Pure, so the script fallback and its tests agree.
 */
export function placement(
  anchor: Box,
  width: number,
  height: number,
  view: { readonly width: number; readonly height: number },
  options: PlaceOptions = {},
): { top: number; left: number; above: boolean } {
  const { gap = 4, rtl: rightToLeft = false, margin = 8 } = options;
  const clamp = (value: number, size: number, room: number): number =>
    Math.max(margin, Math.min(value, room - size - margin));
  const below = anchor.bottom + gap;
  const over = anchor.top - gap - height;
  const fitsBelow = below + height <= view.height - margin;
  const fitsAbove = over >= margin;
  const above = !fitsBelow && (fitsAbove || anchor.top > view.height - anchor.bottom);
  return {
    top: clamp(above ? over : below, height, view.height),
    left: clamp(rightToLeft ? anchor.right - width : anchor.left, width, view.width),
    above,
  };
}

/**
 * Places a floating element under its anchor by script, for browsers without anchor positioning: above it instead
 * where there is no room below, and always inside the viewport. It lines up with the anchor's inline start, so on a
 * right-to-left page it hangs from the right edge. Returns the side it took, or null where CSS places it.
 */
export function placeBelow(target: Element, floating: HTMLElement, gap = 4): 'below' | 'above' | null {
  if (anchors()) return null;
  const { top, left, above } = placement(
    target.getBoundingClientRect(),
    floating.offsetWidth,
    floating.offsetHeight,
    { width: innerWidth, height: innerHeight },
    { gap, rtl: rtl(target) },
  );
  Object.assign(floating.style, { position: 'fixed', margin: '0', top: `${top}px`, left: `${left}px` });
  return above ? 'above' : 'below';
}

/**
 * Keeps a popup that script places (placeBelow, placeBeside or your own `place`) with its anchor while it is open:
 * placed now, then again at most once a frame when the page or any scroller scrolls, the window resizes, or either
 * box changes size. Call it as the popup opens and its disposer as it closes. Where CSS anchor positioning works the
 * styles keep the popup there, and this does nothing.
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
  };
}

/**
 * Places a floating element beside its anchor by script, for browsers without anchor positioning: after the anchor's
 * inline end, or before its start where there is no room, its top `lift` pixels above the anchor's.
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
  Object.assign(floating.style, {
    position: 'fixed',
    margin: '0',
    top: `${Math.max(8, Math.min(rect.top - lift, innerHeight - height - 8))}px`,
    left: `${Math.max(8, Math.min(left, innerWidth - width - 8))}px`,
  });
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
 * which also scrolls every ancestor up to the page. `margin` keeps room for sticky headers: top, then start.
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
  if (box.top < view.top + top) container.scrollTop -= view.top + top - box.top;
  else if (box.bottom > view.bottom) container.scrollTop += box.bottom - view.bottom;
  if (box.left < view.left + start) container.scrollLeft -= view.left + start - box.left;
  else if (box.right > view.right) container.scrollLeft += box.right - view.right;
}

/** The corner a floating element grows from: the anchor's side, top or bottom by where there is room. */
export function origin(target: Element, room: number): string {
  const rect = target.getBoundingClientRect();
  return `${rect.bottom + room < innerHeight ? 'top' : 'bottom'} ${rtl(target) ? 'right' : 'left'}`;
}

interface CommandEventLike extends Event {
  readonly command: string;
  readonly source: Element | null;
}

/** True where `commandfor` buttons open and close dialogs natively. */
export const invokers = (): boolean =>
  typeof HTMLButtonElement !== 'undefined' && 'commandForElement' in HTMLButtonElement.prototype;

/**
 * Calls `handle` for invoker commands aimed at `target` (`<button commandfor="id" command="show-modal">`), natively
 * where browsers support invoker commands and by a click listener elsewhere.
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
      if (button) handle(button.getAttribute('command') ?? '', button);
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

/** Copies text. Where a page may not use the clipboard (plain http), a hidden selection and the copy command instead. */
export async function toClipboard(value: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(value);
    return true;
  } catch {
    const area = document.createElement('textarea');
    area.value = value;
    area.readOnly = true;
    area.className = 'cz-sr';
    document.body.append(area);
    area.select();
    const done = document.execCommand('copy');
    area.remove();
    return done;
  }
}
