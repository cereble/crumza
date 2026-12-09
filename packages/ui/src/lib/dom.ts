import type { Disposer } from './motion/env.ts';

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
 * True where CSS anchor positioning works as the styles write it; elsewhere overlays are placed by script. Chrome 125 to
 * 128 know anchor-name but not position-area, so both are asked.
 */
export const anchors = (): boolean =>
  typeof CSS !== 'undefined' && CSS.supports('anchor-name: --a') && CSS.supports('position-area: top');

let anchorIds = 0;

/** Ties a floating element to its anchor with a unique anchor name, so several on a page never mix. */
export function anchor(target: HTMLElement, floating: HTMLElement): void {
  if (!target.style.getPropertyValue('anchor-name')) {
    anchorIds += 1;
    target.style.setProperty('anchor-name', `--cz-anchor-${anchorIds}`);
  }
  floating.style.setProperty('position-anchor', target.style.getPropertyValue('anchor-name'));
}

/**
 * Places a floating element under its anchor by script, for browsers without anchor positioning. It lines up with
 * the anchor's inline start, so on a right-to-left page it hangs from the right edge.
 */
export function placeBelow(target: Element, floating: HTMLElement, gap = 4): void {
  if (anchors()) return;
  const rect = target.getBoundingClientRect();
  const width = floating.offsetWidth;
  const start = rtl(target) ? rect.right - width : rect.left;
  Object.assign(floating.style, {
    position: 'fixed',
    margin: '0',
    top: `${rect.bottom + gap}px`,
    left: `${Math.max(8, Math.min(start, innerWidth - width - 8))}px`,
  });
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
