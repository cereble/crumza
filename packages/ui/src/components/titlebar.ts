import { closest, track } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import type { Disposer } from '../lib/motion/env.ts';

export type WindowAction = 'close' | 'minimize' | 'maximize';
export type Platform = 'mac' | 'windows' | 'linux';

/** What `cz:window` carries: the button's action. Cancel the event to handle it yourself. */
export interface WindowDetail {
  readonly action: WindowAction;
}

interface WindowControls {
  close?: () => void;
  minimize?: () => void;
  toggleMaximize?: () => void;
}

/** The platform the window runs on, as title bars lay out their buttons. */
export function platform(): Platform {
  const nav = navigator as Navigator & { userAgentData?: { platform?: string } };
  const name = (nav.userAgentData?.platform ?? navigator.platform ?? '').toLowerCase();
  if (name.includes('mac') || /iphone|ipad/.test(name)) return 'mac';
  if (name.includes('win')) return 'windows';
  return name ? 'linux' : 'mac';
}

/**
 * A title bar for a frameless window. Without `data-platform` it takes the platform's own layout, from `platform()`.
 * A window button fires a cancelable `cz:window` with a `WindowDetail`; when nothing cancels it, the button calls
 * `window.windowControls` (`close`, `minimize`, `toggleMaximize`), which the desktop shell's preload script provides.
 * On macOS a double-click on the bar zooms the window, as the platform's own bar does (Windows does it by itself).
 * While the window is in the background the bar shows `data-inactive`. The buttons' names are their own
 * `aria-label`s. The disposer takes back the platform and the state it wrote.
 */
export function titlebar(root: HTMLElement): Disposer {
  const controller = new AbortController();
  const { signal } = controller;
  const t = track(signal);
  if (!root.dataset.platform) t.attr(root, 'data-platform', platform());
  const act = (action: WindowAction): void => {
    const event = new CustomEvent<WindowDetail>('cz:window', { bubbles: true, cancelable: true, detail: { action } });
    if (!root.dispatchEvent(event)) return;
    const controls = (globalThis as { windowControls?: WindowControls }).windowControls;
    if (action === 'maximize') controls?.toggleMaximize?.();
    else controls?.[action]?.();
  };
  root.addEventListener(
    'click',
    (event) => {
      const button = closest(event.target, '.cz-window-button');
      const action = button?.dataset.action;
      if (action === 'close' || action === 'minimize' || action === 'maximize') act(action);
    },
    { signal },
  );
  root.addEventListener(
    'dblclick',
    (event) => {
      if (root.dataset.platform !== 'mac') return;
      const target = event.target instanceof Element ? event.target : null;
      if (target?.closest('button, a, input, select, textarea, [role="button"], [role="menuitem"], [role="tab"]'))
        return;
      act('maximize');
    },
    { signal },
  );
  const sync = (): void => {
    t.attr(root, 'data-inactive', document.hasFocus() ? null : '');
  };
  window.addEventListener('focus', sync, { signal });
  window.addEventListener('blur', sync, { signal });
  sync();
  return () => controller.abort();
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior = { selector: '.cz-titlebar', attach: titlebar };
