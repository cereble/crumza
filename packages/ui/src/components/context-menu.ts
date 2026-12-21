import { noop, type Tracker, track } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import type { Disposer } from '../lib/motion/env.ts';

const byId = (id: string | undefined): HTMLElement | null => (id ? document.getElementById(id) : null);

/** What the areas that share one menu share: who opened it last, and what was set on it, put back by the last one. */
interface Shared {
  users: number;
  opener: HTMLElement | null;
  readonly t: Tracker;
}
const shared = new WeakMap<HTMLElement, Shared>();

/**
 * A context menu: right-click, a long press, or the Menu key on `region` opens `menu` where the pointer is, growing
 * from that point and flipping to stay on screen. It is a manual popover with its own dismissal (Escape, a press
 * or a wheel outside, resizing or leaving the window), because the browser's own would close it as the button or
 * finger lifts. Several areas may share one menu; focus goes back to the one that opened it.
 */
export function contextMenu(region: HTMLElement, menuElement: HTMLElement): Disposer {
  let entry = shared.get(menuElement);
  if (!entry) {
    entry = { users: 0, opener: null, t: track() };
    shared.set(menuElement, entry);
    entry.t.attr(menuElement, 'popover', 'manual');
  }
  const own = entry;
  own.users += 1;
  const t = track();
  const isOpen = (): boolean => menuElement.matches(':popover-open');
  const openAt = (x: number, y: number): void => {
    if (own.opener && own.opener !== region) own.opener.removeAttribute('data-open');
    own.opener = region;
    own.t.attr(menuElement, 'data-at', '');
    own.t.style(menuElement, '--cz-at-x', `${x}px`);
    own.t.style(menuElement, '--cz-at-y', `${y}px`);
    own.t.style(menuElement, '--cz-origin', 'top left');
    if (!isOpen()) menuElement.showPopover();
    const rect = menuElement.getBoundingClientRect();
    const flipX = x + rect.width > innerWidth - 8;
    const flipY = y + rect.height > innerHeight - 8;
    if (flipX) own.t.style(menuElement, '--cz-at-x', `${Math.max(8, x - rect.width)}px`);
    if (flipY) own.t.style(menuElement, '--cz-at-y', `${Math.max(8, y - rect.height)}px`);
    own.t.style(menuElement, '--cz-origin', `${flipY ? 'bottom' : 'top'} ${flipX ? 'right' : 'left'}`);
    t.attr(region, 'data-open', '');
  };
  const close = (): void => {
    if (isOpen()) menuElement.hidePopover();
  };
  let press = 0;
  let start = { x: 0, y: 0 };
  const cancelPress = (): void => window.clearTimeout(press);
  const controller = new AbortController();
  const { signal } = controller;
  region.addEventListener(
    'contextmenu',
    (event) => {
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
      start = { x: event.clientX, y: event.clientY };
      press = window.setTimeout(() => openAt(start.x, start.y), 550);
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
      event.preventDefault();
      const rect = region.getBoundingClientRect();
      openAt(rect.left + 16, rect.top + 16);
    },
    { signal },
  );
  // The dismissals belong to the area that opened the menu, so a shared menu closes once.
  const mine = (): boolean => isOpen() && (own.opener === region || own.opener === null);
  document.addEventListener(
    'pointerdown',
    (event) => {
      if (mine() && !(event.target instanceof Node && menuElement.contains(event.target))) close();
    },
    { capture: true, signal },
  );
  document.addEventListener(
    'keydown',
    (event) => {
      if (event.key !== 'Escape' || !mine()) return;
      // With a submenu open, Escape closes that one alone, as the browser already does for it.
      if (menuElement.querySelector('.cz-menu:popover-open')) return;
      event.preventDefault();
      close();
    },
    { signal },
  );
  // A wheel outside means the reader wants the page back; the page scrolling on its own does not.
  document.addEventListener(
    'wheel',
    (event) => {
      if (mine() && !(event.target instanceof Node && menuElement.contains(event.target))) close();
    },
    { capture: true, passive: true, signal },
  );
  for (const type of ['blur', 'resize'] as const) {
    window.addEventListener(
      type,
      () => {
        if (mine()) close();
      },
      { signal },
    );
  }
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
