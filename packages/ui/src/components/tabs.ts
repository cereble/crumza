import { closest, combine, emit, rtl } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import type { Disposer } from '../lib/motion/env.ts';
import { glide } from '../lib/motion/glide.ts';
import { transitionPanel } from '../lib/motion/transitions.ts';
import { rove } from '../lib/roving.ts';

/** A tab that cannot be chosen: disabled, natively or with aria-disabled. */
const disabled = (tab: Element): boolean => tab.matches(':disabled, [aria-disabled="true"]');

/**
 * Tabs: a `[role=tablist]` of `[role=tab]` buttons with `aria-controls`. One plate rests on the chosen tab and
 * follows the pointer; the panel slides in from the side the choice moved to; arrow keys, Home and End move at once,
 * passing over disabled tabs, which are never chosen. With `data-activation="manual"` the keys only move focus, and
 * Enter or Space chooses. Tabs added later work as the first ones do.
 */
export function tabs(list: HTMLElement): Disposer {
  // Read from the page each time, so tabs added or taken away later count.
  const all = (): HTMLElement[] => [...list.querySelectorAll<HTMLElement>('[role="tab"]')];
  const plate = glide(list, {
    items: '[role="tab"]',
    selected: () => list.querySelector('[aria-selected="true"]'),
    hover: true,
  });
  const panelOf = (tab: HTMLElement): HTMLElement | null =>
    document.getElementById(tab.getAttribute('aria-controls') ?? '');
  const select = (tab: HTMLElement): void => {
    if (disabled(tab)) return;
    const tabs = all();
    const from = tabs.findIndex((other) => other.getAttribute('aria-selected') === 'true');
    const to = tabs.indexOf(tab);
    if (to < 0 || from === to) return;
    for (const other of tabs) {
      const chosen = other === tab;
      other.setAttribute('aria-selected', String(chosen));
      other.tabIndex = chosen ? 0 : -1;
      const panel = panelOf(other);
      if (panel) panel.hidden = !chosen;
    }
    const panel = panelOf(tab);
    if (panel) void transitionPanel(panel, from < 0 ? 0 : to - from);
    plate.select();
    emit(list, 'cz:change', { tab });
  };
  const manual = (): boolean => list.dataset.activation === 'manual';
  const controller = new AbortController();
  const { signal } = controller;
  list.addEventListener(
    'click',
    (event) => {
      const tab = closest(event.target, '[role="tab"]');
      if (tab && list.contains(tab)) select(tab);
    },
    { signal },
  );
  list.addEventListener(
    'keydown',
    (event) => {
      const tab = closest(event.target, '[role="tab"]');
      if (!tab || !list.contains(tab)) return;
      if (manual() && (event.key === 'Enter' || event.key === ' ')) {
        event.preventDefault();
        select(tab);
        return;
      }
      // The keys pass over disabled tabs, as React's tabs do.
      const usable = all().filter((one) => !disabled(one));
      const next = rove(event, usable, usable.includes(tab) ? tab : null, { rtl: rtl(list) });
      if (!next) return;
      event.preventDefault();
      // Under manual activation the Tab stop stays on the chosen tab until Enter or Space moves the choice.
      next.focus();
      if (!manual()) select(next);
    },
    { signal },
  );
  return combine([() => controller.abort(), plate.destroy]);
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior = { selector: '.cz-tabs-list', attach: tabs };
