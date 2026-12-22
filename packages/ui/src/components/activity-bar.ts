import { closest, combine, emit, track } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import { composing } from '../lib/keys.ts';
import type { Disposer } from '../lib/motion/env.ts';
import { glide } from '../lib/motion/glide.ts';
import { rove } from '../lib/roving.ts';
import type { PaneRequest } from './split.ts';

/** What `cz:change` carries from an activity bar: the chosen view, or none when its panel folded away. */
export interface ActivityDetail {
  readonly item: HTMLElement | null;
  readonly value: string | null;
}

/**
 * An activity bar of `.cz-activity` buttons: one view chosen at a time (`aria-pressed`), its plate gliding between
 * them, the Up and Down arrows, Home and End moving along. A button with `data-action` (such as settings) is an
 * action, not a view: it never stays pressed. With `data-controls="pane-id"`, choosing the open view again folds
 * that pane of a split view away and choosing any view opens it again. Every change fires `cz:change`. Views added
 * later work too.
 */
export function activityBar(root: HTMLElement): Disposer {
  const all = (): HTMLElement[] => [...root.querySelectorAll<HTMLElement>('.cz-activity')];
  // The views: every button but the actions.
  const items = (): HTMLElement[] => all().filter((item) => !item.hasAttribute('data-action'));
  const chosen = (): HTMLElement | null =>
    root.querySelector<HTMLElement>('.cz-activity[aria-pressed="true"]:not([data-action])');
  const plate = glide(root, { items: '.cz-activity', selected: chosen, hover: true });
  const controller = new AbortController();
  const { signal } = controller;
  const t = track(signal);
  // A view says whether it is chosen; one written without the attribute starts off. Read again on every press, so a
  // view added later is set up too.
  const setup = (): void => {
    for (const item of items()) if (!item.hasAttribute('aria-pressed')) t.attr(item, 'aria-pressed', 'false');
  };
  setup();
  const pane = (collapsed: boolean): void => {
    const id = root.dataset.controls;
    if (!id) return;
    const detail: PaneRequest = { id, collapsed };
    document.dispatchEvent(new CustomEvent('cz:pane', { detail }));
  };
  root.addEventListener(
    'click',
    (event) => {
      const item = closest(event.target, '.cz-activity');
      if (!item || !root.contains(item) || item.hasAttribute('data-action')) return;
      setup();
      const again = item.getAttribute('aria-pressed') === 'true';
      if (again && root.dataset.controls) {
        item.setAttribute('aria-pressed', 'false');
        pane(true);
        plate.select();
        const detail: ActivityDetail = { item: null, value: null };
        emit(root, 'cz:change', detail);
        return;
      }
      for (const other of items()) other.setAttribute('aria-pressed', String(other === item));
      pane(false);
      plate.select();
      const detail: ActivityDetail = { item, value: item.dataset.value ?? item.getAttribute('aria-label') };
      emit(root, 'cz:change', detail);
    },
    { signal },
  );
  root.addEventListener(
    'keydown',
    (event) => {
      const item = closest(event.target, '.cz-activity');
      if (!item || composing(event)) return;
      const list = all().filter((one) => !one.matches(':disabled'));
      const next = rove(event, list, list.includes(item) ? item : null, { orientation: 'vertical' });
      if (!next) return;
      event.preventDefault();
      next.focus();
    },
    { signal },
  );
  return combine([() => controller.abort(), plate.destroy]);
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior = { selector: '.cz-activitybar', attach: activityBar };
