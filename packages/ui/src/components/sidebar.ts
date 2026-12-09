import { combine } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import { byKeyboard, calm, type Disposer } from '../lib/motion/env.ts';
import { glide } from '../lib/motion/glide.ts';
import { collapse, expand } from '../lib/motion/layout.ts';

const ROWS = '.cz-sidebar-head, .cz-sidebar-heading, .cz-sidebar-item, .cz-tree-row';

/** Numbers the rows top to bottom, so they can arrive one after another. */
function number(root: HTMLElement, name = '--cz-row'): void {
  [...root.querySelectorAll<HTMLElement>(ROWS)].forEach((row, i) => {
    row.style.setProperty(name, String(i));
  });
}

/**
 * A sidebar: one plate under the pointer for its rows and section headings, and sections (`details`) that open
 * on a spring, their rows arriving in turn, and close quicker.
 */
export function sidebar(root: HTMLElement): Disposer {
  const plate = glide(root, { items: '.cz-sidebar-item, .cz-sidebar-heading' });
  number(root);
  const controller = new AbortController();
  const { signal } = controller;
  for (const section of root.querySelectorAll<HTMLDetailsElement>('details.cz-sidebar-section')) {
    const body = section.querySelector<HTMLElement>(':scope > .cz-sidebar-body');
    section.querySelector(':scope > summary')?.addEventListener(
      'click',
      async (event) => {
        if (!body || calm(root) || byKeyboard()) return;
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
        section.open = true;
        number(section, '--cz-row-local');
        section.dataset.opening = '';
        await expand(body);
        window.setTimeout(() => delete section.dataset.opening, 200);
      },
      { signal },
    );
  }
  return combine([() => controller.abort(), plate.destroy]);
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior = { selector: '.cz-sidebar', attach: sidebar };
