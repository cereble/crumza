import { closest, combine, composing, emit } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import type { Disposer } from '../lib/motion/env.ts';
import { glide } from '../lib/motion/glide.ts';
import type { PaneRequest } from './split.ts';

/** What `cz:change` carries from an activity bar: the chosen view, or none when its panel folded away. */
export interface ActivityDetail {
  readonly item: HTMLElement | null;
  readonly value: string | null;
}

/**
 * An activity bar of `.cz-activity` buttons: one view chosen at a time (`aria-pressed`), its plate gliding between
 * them, the Up and Down arrows moving along. With `data-controls="pane-id"`, choosing the open view again folds
 * that pane of a split view away and choosing any view opens it again. Every change fires `cz:change`.
 */
export function activityBar(root: HTMLElement): Disposer {
  const items = (): HTMLElement[] => [...root.querySelectorAll<HTMLElement>('.cz-activity')];
  const chosen = (): HTMLElement | null => root.querySelector<HTMLElement>('.cz-activity[aria-pressed="true"]');
  const plate = glide(root, { items: '.cz-activity', selected: chosen, hover: true });
  const controller = new AbortController();
  const { signal } = controller;
  for (const item of items()) if (!item.hasAttribute('aria-pressed')) item.setAttribute('aria-pressed', 'false');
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
      const list = items();
      const index = list.indexOf(item);
      const next =
        event.key === 'ArrowDown'
          ? list[(index + 1) % list.length]
          : event.key === 'ArrowUp'
            ? list[(index - 1 + list.length) % list.length]
            : undefined;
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
