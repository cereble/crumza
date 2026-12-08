import { combine } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import type { Disposer } from '../lib/motion/env.ts';
import { glide } from '../lib/motion/glide.ts';
import { collapse, expand } from '../lib/motion/layout.ts';

/**
 * Accordion: `details` items with a `.cz-accordion-panel` after the summary. One wash glides over the headers; an
 * item opens on a spring and closes quicker. With `data-exclusive`, opening one closes the open one at the same time.
 */
export function accordion(root: HTMLElement): Disposer {
  const plate = glide(root, { items: 'summary', className: 'cz-glide-over' });
  const items = [...root.querySelectorAll<HTMLDetailsElement>(':scope > details')];
  const panelOf = (item: HTMLDetailsElement): HTMLElement | null => item.querySelector('.cz-accordion-panel');
  const busy = (item: HTMLDetailsElement): boolean => 'opening' in item.dataset || 'closing' in item.dataset;
  const open = async (item: HTMLDetailsElement): Promise<void> => {
    item.open = true;
    item.dataset.opening = '';
    const panel = panelOf(item);
    if (panel) await expand(panel);
    delete item.dataset.opening;
  };
  const close = async (item: HTMLDetailsElement): Promise<void> => {
    item.dataset.closing = '';
    const panel = panelOf(item);
    if (panel) await collapse(panel);
    item.open = false;
    if (panel) {
      for (const animation of panel.getAnimations()) animation.cancel();
      panel.style.removeProperty('overflow');
    }
    delete item.dataset.closing;
  };
  const controller = new AbortController();
  for (const item of items) {
    item.querySelector('summary')?.addEventListener(
      'click',
      (event) => {
        event.preventDefault();
        if (busy(item)) return;
        if (item.open) {
          void close(item);
          return;
        }
        if ('exclusive' in root.dataset) {
          // Every other open item closes, one still opening included, so only one is ever left open.
          for (const other of items)
            if (other !== item && other.open && !('closing' in other.dataset)) void close(other);
        }
        void open(item);
      },
      { signal: controller.signal },
    );
  }
  return combine([() => controller.abort(), plate.destroy]);
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior = { selector: '.cz-accordion', attach: accordion };
