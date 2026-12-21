import { track } from '../lib/dom.ts';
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
  // What a fold marks on its section and rows goes on dispose, even halfway through a fold.
  const t = track(signal);
  const timers = new Set<number>();
  const folding = new WeakSet<HTMLDetailsElement>();
  for (const section of root.querySelectorAll<HTMLDetailsElement>('details.cz-inspector-section')) {
    const body = section.querySelector<HTMLElement>(':scope > .cz-inspector-body');
    section.querySelector(':scope > summary')?.addEventListener(
      'click',
      async (event) => {
        // An action in the heading is a button of its own: it opens its popover or submits its form, motion or not,
        // and the section stays as it is, as a summary leaves a press on a button inside it.
        if (event.target instanceof Element && event.target.closest('.cz-inspector-actions')) return;
        if (!body || calm(root) || byKeyboard()) return;
        event.preventDefault();
        if (folding.has(section)) return;
        folding.add(section);
        if (section.open) {
          t.attr(section, 'data-closing', '');
          await collapse(body);
          folding.delete(section);
          if (signal.aborted) return;
          section.open = false;
          for (const animation of body.getAnimations()) animation.cancel();
          body.style.removeProperty('overflow');
          t.attr(section, 'data-closing', null);
          return;
        }
        [...body.children].forEach((row, i) => {
          t.style(row, '--cz-row', String(i));
        });
        section.open = true;
        t.attr(section, 'data-opening', '');
        await expand(body);
        const timer = window.setTimeout(() => {
          timers.delete(timer);
          folding.delete(section);
          t.attr(section, 'data-opening', null);
        }, 250);
        timers.add(timer);
      },
      { signal },
    );
  }
  return () => {
    for (const timer of timers) window.clearTimeout(timer);
    controller.abort();
  };
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior = { selector: '.cz-inspector', attach: inspector };
