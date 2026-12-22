import { closest, combine, type Tracker, track } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import { folder } from '../lib/fold.ts';
import { byKeyboard, calm, type Disposer } from '../lib/motion/env.ts';
import { glide } from '../lib/motion/glide.ts';

const ROWS = '.cz-sidebar-head, .cz-sidebar-heading, .cz-sidebar-item, .cz-tree-row';

/** Numbers the rows top to bottom, so they can arrive one after another. */
function number(t: Tracker, root: HTMLElement, name = '--cz-row'): void {
  [...root.querySelectorAll<HTMLElement>(ROWS)].forEach((row, i) => {
    t.style(row, name, String(i));
  });
}

/**
 * A sidebar: one plate under the pointer for its rows and section headings, and sections (`details`) that open
 * on a spring, their rows arriving in turn, and close quicker. A press during either takes it back from where it got
 * to. Sections and rows added later work too.
 */
export function sidebar(root: HTMLElement): Disposer {
  const plate = glide(root, { items: '.cz-sidebar-item, .cz-sidebar-heading' });
  const controller = new AbortController();
  const { signal } = controller;
  const t = track(signal);
  number(t, root);
  const bodyOf = (section: HTMLDetailsElement): HTMLElement | null =>
    section.querySelector<HTMLElement>(':scope > .cz-sidebar-body');
  // The rows finish arriving a moment after the section has opened.
  const folds = folder(t, bodyOf, { linger: 200 });
  // A row with aria-disabled stays focusable, so it can be found, but a press on it goes nowhere: caught on the way
  // down, before a router's own click handler sees it.
  root.addEventListener(
    'click',
    (event) => {
      if (!closest(event.target, '.cz-sidebar-item[aria-disabled="true"]')) return;
      event.preventDefault();
      event.stopPropagation();
    },
    { capture: true, signal },
  );
  root.addEventListener(
    'click',
    (event) => {
      const summary = closest(event.target, 'summary');
      const section = summary?.parentElement;
      if (!(section instanceof HTMLDetailsElement) || !section.matches('.cz-sidebar-section')) return;
      if (summary !== section.querySelector(':scope > summary') || !root.contains(section)) return;
      // Keys and reduced motion leave the section to open and close at once, as details do.
      if (!bodyOf(section) || calm(root) || byKeyboard()) return;
      event.preventDefault();
      if (folds.shown(section)) {
        folds.shut(section);
        return;
      }
      number(t, root);
      number(t, section, '--cz-row-local');
      folds.open(section);
    },
    { signal },
  );
  return combine([() => controller.abort(), plate.destroy]);
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior = { selector: '.cz-sidebar', attach: sidebar };
