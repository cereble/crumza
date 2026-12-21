import { closest, combine, emit, track } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import type { Disposer } from '../lib/motion/env.ts';
import { glide } from '../lib/motion/glide.ts';

/** Any list of links or buttons marked with `aria-current`: one plate rests on the current one and follows the pointer. */
export function nav(root: HTMLElement, items = 'a, button'): Disposer {
  const plate = glide(root, {
    items,
    selected: () => root.querySelector('[aria-current]:not([aria-current="false"])'),
    hover: true,
  });
  const observer = new MutationObserver(() => plate.select());
  observer.observe(root, { subtree: true, attributeFilter: ['aria-current'] });
  return combine([() => observer.disconnect(), plate.destroy]);
}

/**
 * Pagination: `.cz-page` items, the current one with `aria-current="page"`. Links navigate on their own; buttons with
 * `data-page` move the current page here and fire `cz:page`, and the arrows (`data-step`) step through them.
 */
export function pagination(root: HTMLElement): Disposer {
  const stop = nav(root, '.cz-page:not([data-step])');
  const controller = new AbortController();
  const t = track(controller.signal);
  const pages = (): HTMLElement[] => [...root.querySelectorAll<HTMLElement>('.cz-page[data-page]')];
  const prev = root.querySelector<HTMLButtonElement>('[data-step="prev"]');
  const next = root.querySelector<HTMLButtonElement>('[data-step="next"]');
  const sync = (): void => {
    const list = pages();
    const index = list.findIndex((page) => page.getAttribute('aria-current') === 'page');
    const limits: [HTMLButtonElement | null, boolean][] = [
      [prev, index <= 0],
      [next, index < 0 || index >= list.length - 1],
    ];
    for (const [arrow, off] of limits) {
      if (!arrow) continue;
      // Disabling the arrow in hand would drop focus to the page, so the current page takes it first.
      if (off && arrow === document.activeElement) list[index]?.focus();
      if (arrow.disabled !== off) t.attr(arrow, 'disabled', off ? '' : null);
    }
  };
  const go = (page: HTMLElement | undefined): void => {
    if (!page) return;
    for (const other of pages()) {
      if (other === page) other.setAttribute('aria-current', 'page');
      else other.removeAttribute('aria-current');
    }
    sync();
    emit(root, 'cz:page', { page: page.dataset.page });
  };
  root.addEventListener(
    'click',
    (event) => {
      const target = closest(event.target, '.cz-page');
      if (!target) return;
      // A page marked aria-disabled is not a choice, a link included.
      if (target.getAttribute('aria-disabled') === 'true') {
        event.preventDefault();
        return;
      }
      if (target instanceof HTMLAnchorElement) return;
      const list = pages();
      const index = list.findIndex((page) => page.getAttribute('aria-current') === 'page');
      if (target.dataset.step === 'prev') go(list[index - 1]);
      else if (target.dataset.step === 'next') go(list[index + 1]);
      else go(target);
    },
    { signal: controller.signal },
  );
  sync();
  return combine([() => controller.abort(), stop]);
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior = { selector: '.cz-pagination', attach: pagination };
