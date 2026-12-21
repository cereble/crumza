import { closest, track } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import { folder } from '../lib/fold.ts';
import { byKeyboard, calm, type Disposer } from '../lib/motion/env.ts';

/**
 * An inspector: sections that are `details` fold on a spring, their rows arriving one after another as they open,
 * and close quicker. A press during either takes it back from where it got to. Sections added later work too.
 */
export function inspector(root: HTMLElement): Disposer {
  const controller = new AbortController();
  const { signal } = controller;
  const t = track(signal);
  const bodyOf = (section: HTMLDetailsElement): HTMLElement | null =>
    section.querySelector<HTMLElement>(':scope > .cz-inspector-body');
  // The rows finish arriving a moment after the section has opened.
  const folds = folder(t, bodyOf, { linger: 250 });
  root.addEventListener(
    'click',
    (event) => {
      // An action in the heading is a button of its own: it opens its popover or submits its form, motion or not, and
      // the section stays as it is, as a summary leaves a press on a button inside it.
      if (closest(event.target, '.cz-inspector-actions')) return;
      const summary = closest(event.target, 'summary');
      const section = summary?.parentElement;
      if (!(section instanceof HTMLDetailsElement) || !section.matches('.cz-inspector-section')) return;
      const body = bodyOf(section);
      // Keys and reduced motion leave the section to open and close at once, as details do.
      if (!body || calm(root) || byKeyboard()) return;
      event.preventDefault();
      if (folds.shown(section)) {
        folds.shut(section);
        return;
      }
      [...body.children].forEach((row, i) => {
        t.style(row, '--cz-row', String(i));
      });
      folds.open(section);
    },
    { signal },
  );
  return () => controller.abort();
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior = { selector: '.cz-inspector', attach: inspector };
