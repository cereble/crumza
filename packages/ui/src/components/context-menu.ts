import { noop } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import type { Disposer } from '../lib/motion/env.ts';

const byId = (id: string | undefined): HTMLElement | null => (id ? document.getElementById(id) : null);

/**
 * A context menu: right-click, a long press, or the Menu key on `region` opens `menu` where the pointer is, growing
 * from that point and flipping to stay on screen. It is a manual popover with its own dismissal (Escape, a press
 * or a wheel outside, resizing or leaving the window), because the browser's own would close it as the button or
 * finger lifts.
 */
export function contextMenu(region: HTMLElement, menuElement: HTMLElement): Disposer {
  menuElement.popover = 'manual';
  const isOpen = (): boolean => menuElement.matches(':popover-open');
  const openAt = (x: number, y: number): void => {
    menuElement.dataset.at = '';
    menuElement.style.setProperty('--cz-at-x', `${x}px`);
    menuElement.style.setProperty('--cz-at-y', `${y}px`);
    menuElement.style.setProperty('--cz-origin', 'top left');
    if (!isOpen()) menuElement.showPopover();
    const rect = menuElement.getBoundingClientRect();
    const flipX = x + rect.width > innerWidth - 8;
    const flipY = y + rect.height > innerHeight - 8;
    if (flipX) menuElement.style.setProperty('--cz-at-x', `${Math.max(8, x - rect.width)}px`);
    if (flipY) menuElement.style.setProperty('--cz-at-y', `${Math.max(8, y - rect.height)}px`);
    menuElement.style.setProperty('--cz-origin', `${flipY ? 'bottom' : 'top'} ${flipX ? 'right' : 'left'}`);
    region.dataset.open = '';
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
  document.addEventListener(
    'pointerdown',
    (event) => {
      if (isOpen() && !(event.target instanceof Node && menuElement.contains(event.target))) close();
    },
    { capture: true, signal },
  );
  document.addEventListener(
    'keydown',
    (event) => {
      if (event.key !== 'Escape' || !isOpen()) return;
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
      if (isOpen() && !(event.target instanceof Node && menuElement.contains(event.target))) close();
    },
    { capture: true, passive: true, signal },
  );
  for (const type of ['blur', 'resize'] as const) window.addEventListener(type, close, { signal });
  // However the menu closes, a choice included, focus that was in it goes back to the region instead of the page.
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
      if ((event as ToggleEvent).newState !== 'closed') return;
      delete region.dataset.open;
      // Focus is lost if it fell to the page, or if it is still in the menu while its exit transition plays.
      const active = document.activeElement;
      const lost = active === null || active === document.body || menuElement.contains(active);
      if (hadFocus && lost) region.focus({ preventScroll: true });
      hadFocus = false;
    },
    { signal },
  );
  return () => {
    controller.abort();
    cancelPress();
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
