import type { Behavior } from '../lib/enhance.ts';
import { byKeyboard, calm, type Disposer } from '../lib/motion/env.ts';
import { collapse, expand } from '../lib/motion/layout.ts';

/**
 * An inspector: sections that are `details` fold on a spring, their rows arriving one after another as they open,
 * and close quicker.
 */
export function inspector(root: HTMLElement): Disposer {
  const controller = new AbortController();
  const { signal } = controller;
  for (const section of root.querySelectorAll<HTMLDetailsElement>('details.cz-inspector-section')) {
    const body = section.querySelector<HTMLElement>(':scope > .cz-inspector-body');
    section.querySelector(':scope > summary')?.addEventListener(
      'click',
      async (event) => {
        if (!body || calm(root) || byKeyboard()) return;
        if (event.target instanceof Element && event.target.closest('.cz-inspector-actions')) {
          event.preventDefault();
          return;
        }
        event.preventDefault();
        if ('opening' in section.dataset || 'closing' in section.dataset) return;
        if (section.open) {
          section.dataset.closing = '';
          await collapse(body);
          section.open = false;
          for (const animation of body.getAnimations()) animation.cancel();
          body.style.removeProperty('overflow');
          delete section.dataset.closing;
          return;
        }
        [...body.children].forEach((row, i) => {
          if (row instanceof HTMLElement) row.style.setProperty('--cz-row', String(i));
        });
        section.open = true;
        section.dataset.opening = '';
        await expand(body);
        window.setTimeout(() => delete section.dataset.opening, 250);
      },
      { signal },
    );
  }
  return () => controller.abort();
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior = { selector: '.cz-inspector', attach: inspector };
