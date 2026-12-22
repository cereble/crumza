import { closest, combine, track } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import { folder } from '../lib/fold.ts';
import type { Disposer } from '../lib/motion/env.ts';
import { glide } from '../lib/motion/glide.ts';

/**
 * Accordion: `details` items with a `.cz-accordion-panel` after the summary. One wash glides over the headers; an
 * item opens on a spring and closes quicker. A press during either takes it back from where it got to, so no press
 * is lost. With `data-exclusive`, opening one closes the open one at the same time. Items added later work too.
 */
export function accordion(root: HTMLElement): Disposer {
  const plate = glide(root, { items: 'summary', className: 'cz-glide-over' });
  const controller = new AbortController();
  const { signal } = controller;
  const t = track(signal);
  const items = (): HTMLDetailsElement[] => [...root.querySelectorAll<HTMLDetailsElement>(':scope > details')];
  const { shown, open, shut } = folder(t, (item) => item.querySelector<HTMLElement>('.cz-accordion-panel'));
  root.addEventListener(
    'click',
    (event) => {
      const summary = closest(event.target, 'summary');
      const item = summary?.parentElement;
      if (!(item instanceof HTMLDetailsElement) || item.parentElement !== root) return;
      if (summary !== item.querySelector(':scope > summary')) return;
      event.preventDefault();
      if (shown(item)) {
        shut(item);
        return;
      }
      if ('exclusive' in root.dataset) {
        // Every other open item closes, one still opening included, so only one is ever left open.
        for (const other of items()) if (other !== item && shown(other)) shut(other);
      }
      open(item);
    },
    { signal },
  );
  return combine([() => controller.abort(), plate.destroy]);
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior = { selector: '.cz-accordion', attach: accordion };
