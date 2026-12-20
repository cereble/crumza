import { closest, combine, type Tracker, track } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import { byKeyboard, calm, type Disposer } from '../lib/motion/env.ts';
import { glide } from '../lib/motion/glide.ts';
import { collapse, expand } from '../lib/motion/layout.ts';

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
  // Counts each section's motions, so one that was taken back does nothing when it ends.
  const runs = new WeakMap<HTMLDetailsElement, number>();
  const begin = (section: HTMLDetailsElement): number => {
    const run = (runs.get(section) ?? 0) + 1;
    runs.set(section, run);
    return run;
  };
  const shut = async (section: HTMLDetailsElement, body: HTMLElement): Promise<void> => {
    const run = begin(section);
    t.attr(section, 'data-opening', null);
    t.attr(section, 'data-closing', '');
    await collapse(body);
    if (runs.get(section) !== run) return;
    section.open = false;
    for (const animation of body.getAnimations()) animation.cancel();
    body.style.removeProperty('overflow');
    t.attr(section, 'data-closing', null);
  };
  const show = async (section: HTMLDetailsElement, body: HTMLElement): Promise<void> => {
    const run = begin(section);
    section.open = true;
    number(t, root);
    number(t, section, '--cz-row-local');
    t.attr(section, 'data-closing', null);
    t.attr(section, 'data-opening', '');
    await expand(body);
    // The rows finish arriving a moment after the section has opened.
    window.setTimeout(() => {
      if (runs.get(section) === run) t.attr(section, 'data-opening', null);
    }, 200);
  };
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
      const body = section.querySelector<HTMLElement>(':scope > .cz-sidebar-body');
      // Keys and reduced motion leave the section to open and close at once, as details do.
      if (!body || calm(root) || byKeyboard()) return;
      event.preventDefault();
      if (section.open && !section.hasAttribute('data-closing')) void shut(section, body);
      else void show(section, body);
    },
    { signal },
  );
  return combine([() => controller.abort(), plate.destroy]);
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior = { selector: '.cz-sidebar', attach: sidebar };
