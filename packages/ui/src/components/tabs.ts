import { closest, combine, emit, rtl } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import { animate } from '../lib/motion/animate.ts';
import { byKeyboard, type Disposer } from '../lib/motion/env.ts';
import { glide } from '../lib/motion/glide.ts';
import { SPRING, springEasing } from '../lib/motion/spring.ts';

/**
 * Tabs: a `[role=tablist]` of `[role=tab]` buttons with `aria-controls`. One plate rests on the chosen tab and
 * follows the pointer; the panel slides in from the side the choice moved to; arrow keys, Home and End move at once.
 */
export function tabs(list: HTMLElement): Disposer {
  const all = [...list.querySelectorAll<HTMLElement>('[role="tab"]')];
  const plate = glide(list, {
    items: '[role="tab"]',
    selected: () => list.querySelector('[aria-selected="true"]'),
    hover: true,
  });
  const panelOf = (tab: HTMLElement): HTMLElement | null =>
    document.getElementById(tab.getAttribute('aria-controls') ?? '');
  const select = (tab: HTMLElement): void => {
    const from = all.findIndex((other) => other.getAttribute('aria-selected') === 'true');
    const to = all.indexOf(tab);
    if (from === to) return;
    for (const other of all) {
      const chosen = other === tab;
      other.setAttribute('aria-selected', String(chosen));
      other.tabIndex = chosen ? 0 : -1;
      const panel = panelOf(other);
      if (panel) panel.hidden = !chosen;
    }
    const panel = panelOf(tab);
    if (panel && !byKeyboard()) {
      void animate(
        panel,
        // Toward the side the choice moved to, which is the other way on a right-to-left page.
        { opacity: [0, 1], translate: [`${(to > from ? 16 : -16) * (rtl(panel) ? -1 : 1)}px 0`, '0 0'] },
        springEasing(SPRING.smooth),
      );
    }
    plate.select();
    emit(list, 'cz:change', { tab });
  };
  const controller = new AbortController();
  const { signal } = controller;
  list.addEventListener(
    'click',
    (event) => {
      const tab = closest(event.target, '[role="tab"]');
      if (tab) select(tab);
    },
    { signal },
  );
  list.addEventListener(
    'keydown',
    (event) => {
      // The keys pass over disabled tabs, as React's tabs do.
      const usable = all.filter((tab) => !tab.matches(':disabled') && tab.getAttribute('aria-disabled') !== 'true');
      const index = usable.indexOf(document.activeElement as HTMLElement);
      if (index < 0) return;
      const rtl = getComputedStyle(list).direction === 'rtl';
      const forward = rtl ? 'ArrowLeft' : 'ArrowRight';
      const back = rtl ? 'ArrowRight' : 'ArrowLeft';
      const next =
        event.key === forward
          ? usable[(index + 1) % usable.length]
          : event.key === back
            ? usable[(index - 1 + usable.length) % usable.length]
            : event.key === 'Home'
              ? usable[0]
              : event.key === 'End'
                ? usable.at(-1)
                : undefined;
      if (!next) return;
      event.preventDefault();
      select(next);
      next.focus();
    },
    { signal },
  );
  return combine([() => controller.abort(), plate.destroy]);
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior = { selector: '.cz-tabs-list', attach: tabs };
