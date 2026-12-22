import { noop, type Tracker, track } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import type { Disposer } from '../lib/motion/env.ts';
import { onDismiss, placeAt, takesPress } from './context-menu-core.ts';

const byId = (id: string | undefined): HTMLElement | null => (id ? document.getElementById(id) : null);

/** What the areas that share one menu share: who opened it last, and what was set on it, put back by the last one. */
interface Shared {
  users: number;
  opener: HTMLElement | null;
  /** Stops listening for what closes the menu. */
  unwatch: Disposer;
  readonly t: Tracker;
}
const shared = new WeakMap<HTMLElement, Shared>();

/** How long a touch rests on an area before its menu opens, in milliseconds. */
const LONG_PRESS = 550;

/**
 * A context menu: right-click, a long press, or the Menu key on `region` opens `menu` where the pointer is, growing
 * from that point and flipping to stay on screen. It is a manual popover with its own dismissal (Escape, a press
 * or a wheel outside, resizing or leaving the window), because the browser's own would close it as the button or
 * finger lifts. Several areas may share one menu; focus goes back to the one that opened it. An area inside another
 * opens its own menu only, and a page that prevents the event keeps the menu shut.
 */
export function contextMenu(region: HTMLElement, menuElement: HTMLElement): Disposer {
  let entry = shared.get(menuElement);
  if (!entry) {
    entry = { users: 0, opener: null, unwatch: noop, t: track() };
    shared.set(menuElement, entry);
    entry.t.attr(menuElement, 'popover', 'manual');
  }
  const own = entry;
  own.users += 1;
  const t = track();
  const close = (): void => {
    if (menuElement.matches(':popover-open')) menuElement.hidePopover();
  };
  const openAt = (x: number, y: number): void => {
    if (own.opener && own.opener !== region) own.opener.removeAttribute('data-open');
    own.opener = region;
    own.t.attr(menuElement, 'data-at', '');
    if (!menuElement.matches(':popover-open')) menuElement.showPopover();
    placeAt(menuElement, x, y, (property, value) => own.t.style(menuElement, property, value));
    t.attr(region, 'data-open', '');
    own.unwatch();
    const watch = new AbortController();
    own.unwatch = () => watch.abort();
    onDismiss(menuElement, close, watch.signal);
  };
  let press = 0;
  let start = { x: 0, y: 0 };
  const cancelPress = (): void => window.clearTimeout(press);
  const controller = new AbortController();
  const { signal } = controller;
  region.addEventListener(
    'contextmenu',
    (event) => {
      if (event.defaultPrevented) return;
      event.preventDefault();
      cancelPress();
      openAt(event.clientX, event.clientY);
    },
    { signal },
  );
  region.addEventListener(
    'pointerdown',
    (event) => {
      if (event.pointerType !== 'touch') return;
      // A second finger makes it a pinch, not a long press.
      cancelPress();
      if (!event.isPrimary || !takesPress(event)) return;
      start = { x: event.clientX, y: event.clientY };
      press = window.setTimeout(() => openAt(start.x, start.y), LONG_PRESS);
    },
    { signal },
  );
  region.addEventListener(
    'pointermove',
    (event) => {
      if (Math.hypot(event.clientX - start.x, event.clientY - start.y) > 10) cancelPress();
    },
    { signal },
  );
  region.addEventListener('pointerup', cancelPress, { signal });
  region.addEventListener('pointercancel', cancelPress, { signal });
  region.addEventListener(
    'keydown',
    (event) => {
      if (event.key !== 'ContextMenu' && !(event.shiftKey && event.key === 'F10')) return;
      if (event.defaultPrevented) return;
      event.preventDefault();
      const rect = region.getBoundingClientRect();
      openAt(rect.left + 16, rect.top + 16);
    },
    { signal },
  );
  // However the menu closes, a choice included, focus that was in it goes back to the area that opened it instead of
  // the page.
  let hadFocus = false;
  menuElement.addEventListener(
    'beforetoggle',
    (event) => {
      if ((event as ToggleEvent).newState === 'closed') hadFocus = menuElement.contains(document.activeElement);
    },
    { signal },
  );
  menuElement.addEventListener(
    'toggle',
    (event) => {
      if ((event as ToggleEvent).newState !== 'closed' || own.opener !== region) return;
      own.opener = null;
      own.unwatch();
      t.attr(region, 'data-open', null);
      // Focus is lost if it fell to the page, or if it is still in the menu while its exit transition plays.
      const active = document.activeElement;
      const lost = active === null || active === document.body || menuElement.contains(active);
      if (hadFocus && lost) region.focus({ preventScroll: true });
      hadFocus = false;
    },
    { signal },
  );
  let done = false;
  return () => {
    if (done) return;
    done = true;
    controller.abort();
    cancelPress();
    // A manual popover has no light dismissal, so one this area left open would stay open for good.
    if (own.opener === region) {
      own.opener = null;
      own.unwatch();
      close();
    }
    t();
    own.users -= 1;
    if (own.users > 0 || shared.get(menuElement) !== own) return;
    shared.delete(menuElement);
    own.t();
  };
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior = {
  selector: '[data-cz-contextmenu]',
  attach: (region) => {
    const target = byId(region.dataset.czContextmenu);
    return target ? contextMenu(region, target) : noop;
  },
};
