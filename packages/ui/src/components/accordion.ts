import { closest, combine, track } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import type { Disposer } from '../lib/motion/env.ts';
import { glide } from '../lib/motion/glide.ts';
import { collapse, expand } from '../lib/motion/layout.ts';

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
  const panelOf = (item: HTMLDetailsElement): HTMLElement | null => item.querySelector('.cz-accordion-panel');
  // Counts each item's motions, so one that was taken back does nothing when it ends.
  const runs = new WeakMap<HTMLDetailsElement, number>();
  const begin = (item: HTMLDetailsElement): number => {
    const run = (runs.get(item) ?? 0) + 1;
    runs.set(item, run);
    return run;
  };
  const shown = (item: HTMLDetailsElement): boolean => item.open && !item.hasAttribute('data-closing');
  const open = async (item: HTMLDetailsElement): Promise<void> => {
    const run = begin(item);
    item.open = true;
    t.attr(item, 'data-closing', null);
    t.attr(item, 'data-opening', '');
    const panel = panelOf(item);
    if (panel) await expand(panel);
    if (runs.get(item) === run) t.attr(item, 'data-opening', null);
  };
  const close = async (item: HTMLDetailsElement): Promise<void> => {
    const run = begin(item);
    t.attr(item, 'data-opening', null);
    t.attr(item, 'data-closing', '');
    const panel = panelOf(item);
    if (panel) await collapse(panel);
    if (runs.get(item) !== run) return;
    item.open = false;
    if (panel) {
      for (const animation of panel.getAnimations()) animation.cancel();
      panel.style.removeProperty('overflow');
    }
    t.attr(item, 'data-closing', null);
  };
  root.addEventListener(
    'click',
    (event) => {
      const summary = closest(event.target, 'summary');
      const item = summary?.parentElement;
      if (!(item instanceof HTMLDetailsElement) || item.parentElement !== root) return;
      if (summary !== item.querySelector(':scope > summary')) return;
      event.preventDefault();
      if (shown(item)) {
        void close(item);
        return;
      }
      if ('exclusive' in root.dataset) {
        // Every other open item closes, one still opening included, so only one is ever left open.
        for (const other of items()) if (other !== item && shown(other)) void close(other);
      }
      void open(item);
    },
    { signal },
  );
  return combine([() => controller.abort(), plate.destroy]);
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior = { selector: '.cz-accordion', attach: accordion };
