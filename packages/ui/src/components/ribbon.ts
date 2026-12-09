import { closest, combine, composing, emit, rtl } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import { calm, type Disposer } from '../lib/motion/env.ts';
import { glide } from '../lib/motion/glide.ts';

/**
 * A ribbon (`.cz-ribbon` with `.cz-ribbon-tabs` of `[role=tab]` buttons and `.cz-ribbon-panel` panels named by
 * `aria-controls`). Choosing a tab slides its panel in from that side and glides the plate to the tab; the arrows
 * move between tabs. Double-clicking a tab, or a button with `data-ribbon-fold`, folds the ribbon to its tabs; folded,
 * a tab opens its panel over the page until a command runs or you click elsewhere. Fires `cz:change` with the tab.
 */
export function ribbon(root: HTMLElement): Disposer {
  const strip = root.querySelector<HTMLElement>('.cz-ribbon-tabs');
  if (!strip) return () => {};
  const tabs = (): HTMLElement[] => [...strip.querySelectorAll<HTMLElement>('[role="tab"]')];
  const current = (): HTMLElement | null => strip.querySelector<HTMLElement>('[role="tab"][aria-selected="true"]');
  const plate = glide(strip, { items: '[role="tab"]', selected: current, hover: true });
  const panelOf = (tab: Element): HTMLElement | null => {
    const id = tab.getAttribute('aria-controls');
    return id ? document.getElementById(id) : null;
  };
  for (const tab of tabs()) {
    const on = tab.getAttribute('aria-selected') === 'true';
    tab.tabIndex = on ? 0 : -1;
    const panel = panelOf(tab);
    if (panel) panel.hidden = !on;
  }
  const controller = new AbortController();
  const { signal } = controller;

  const choose = (tab: HTMLElement, focus = false): void => {
    const before = current();
    if (before === tab) {
      if ('folded' in root.dataset) root.toggleAttribute('data-peek');
      return;
    }
    const list = tabs();
    const from = before ? list.indexOf(before) : -1;
    const to = list.indexOf(tab);
    for (const other of list) {
      const on = other === tab;
      other.setAttribute('aria-selected', String(on));
      other.tabIndex = on ? 0 : -1;
      const panel = panelOf(other);
      if (panel) panel.hidden = !on;
    }
    const panel = panelOf(tab);
    if (panel && !calm(root)) {
      // The panel comes in from the side of the tab you moved to.
      const side = (to > from ? 1 : -1) * (rtl(root) ? -1 : 1);
      panel.style.setProperty('--cz-from', String(side));
      delete panel.dataset.entering;
      void panel.offsetWidth;
      panel.dataset.entering = '';
      window.setTimeout(() => delete panel.dataset.entering, 340);
    }
    if ('folded' in root.dataset) root.dataset.peek = '';
    plate.select();
    if (focus) tab.focus();
    emit(tab, 'cz:change', { item: tab, value: tab.dataset.value ?? tab.textContent?.trim() ?? '' });
  };
  const fold = (folded = !('folded' in root.dataset)): void => {
    root.toggleAttribute('data-folded', folded);
    delete root.dataset.peek;
    for (const button of root.querySelectorAll('[data-ribbon-fold]'))
      button.setAttribute('aria-pressed', String(folded));
  };

  strip.addEventListener(
    'click',
    (event) => {
      const tab = closest(event.target, '[role="tab"]');
      if (tab && strip.contains(tab)) choose(tab);
    },
    { signal },
  );
  strip.addEventListener(
    'dblclick',
    (event) => {
      if (closest(event.target, '[role="tab"]')) fold();
    },
    { signal },
  );
  strip.addEventListener(
    'keydown',
    (event) => {
      const tab = closest(event.target, '[role="tab"]');
      if (!tab || composing(event)) return;
      const list = tabs();
      const index = list.indexOf(tab);
      const forward = rtl(root) ? 'ArrowLeft' : 'ArrowRight';
      const back = rtl(root) ? 'ArrowRight' : 'ArrowLeft';
      const next =
        event.key === forward
          ? list[(index + 1) % list.length]
          : event.key === back
            ? list[(index - 1 + list.length) % list.length]
            : event.key === 'Home'
              ? list[0]
              : event.key === 'End'
                ? list.at(-1)
                : undefined;
      if (!next) return;
      event.preventDefault();
      choose(next, true);
    },
    { signal },
  );
  root.addEventListener(
    'click',
    (event) => {
      if (closest(event.target, '[data-ribbon-fold]')) {
        fold();
        return;
      }
      // Folded, a command closes the panel that opened over the page.
      if ('peek' in root.dataset && closest(event.target, '.cz-ribbon-panel button')) delete root.dataset.peek;
    },
    { signal },
  );
  document.addEventListener(
    'pointerdown',
    (event) => {
      if ('peek' in root.dataset && !(event.target instanceof Node && root.contains(event.target))) {
        delete root.dataset.peek;
      }
    },
    { signal },
  );
  return combine([() => controller.abort(), plate.destroy]);
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior = { selector: '.cz-ribbon', attach: ribbon };
