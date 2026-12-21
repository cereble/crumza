import { rtl } from '../lib/dom.ts';

/*
 * What the plain HTML context menu and the React ContextMenu share: which area a press is for, where the menu opens and
 * what closes it. The menu is a manual popover, because the browser's own dismissal would close it as the button or
 * the finger that opened it lifts.
 */

/** The room a menu keeps to the window's edges, in pixels. */
const EDGE = 8;

const taken = new WeakSet<Event>();

/** True for the first area that asks about a press, so an area inside another one opens its own menu and no other. */
export function takesPress(event: Event): boolean {
  if (taken.has(event)) return false;
  taken.add(event);
  return true;
}

/**
 * Puts a menu that has just opened at a point of the window, the corner it grows from on the point. It opens after the
 * point (before it, right to left) and below, and turns to the other side where it would cross the window's edge.
 * `style` writes a custom property on it.
 */
export function placeAt(
  menu: HTMLElement,
  x: number,
  y: number,
  style: (property: string, value: string) => void,
): void {
  // Its full size, which it only grows to. Reading it starts the entrance, from whatever corner the menu had last, so
  // the menu is taken off the page and put back: then it grows from the corner chosen here.
  const { transition, display } = menu.style;
  menu.style.transition = 'none';
  const { offsetWidth: width, offsetHeight: height } = menu;
  const before = x + width > innerWidth - EDGE || (rtl(menu) && x - width >= EDGE);
  const above = y + height > innerHeight - EDGE;
  style('--cz-at-x', `${before ? Math.max(EDGE, x - width) : x}px`);
  style('--cz-at-y', `${above ? Math.max(EDGE, y - height) : y}px`);
  style('--cz-origin', `${above ? 'bottom' : 'top'} ${before ? 'right' : 'left'}`);
  menu.style.display = 'none';
  void menu.offsetWidth;
  menu.style.transition = transition;
  menu.style.display = display;
}

/**
 * Calls `close` when an open menu should go: on Escape, on a press or a wheel outside it, and when the window changes
 * size or loses focus. A wheel outside means the reader wants the page back; the page scrolling on its own does not.
 * Until `signal` ends, which the caller does as the menu closes.
 */
export function onDismiss(menu: HTMLElement, close: () => void, signal: AbortSignal): void {
  const outside = (event: Event): void => {
    if (!(event.target instanceof Node && menu.contains(event.target))) close();
  };
  document.addEventListener('pointerdown', outside, { capture: true, signal });
  document.addEventListener('wheel', outside, { capture: true, passive: true, signal });
  document.addEventListener(
    'keydown',
    (event) => {
      if (event.key !== 'Escape') return;
      // With a submenu open, Escape closes that one alone, as the browser already does for it.
      if (menu.querySelector('.cz-menu:popover-open')) return;
      event.preventDefault();
      close();
    },
    { signal },
  );
  for (const type of ['blur', 'resize'] as const) window.addEventListener(type, close, { signal });
  // Windows asks for a context menu as the Menu key lifts, when focus is in this one already: the browser's would open
  // over it.
  menu.addEventListener('contextmenu', (event) => event.preventDefault(), { signal });
}
