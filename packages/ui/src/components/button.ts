import { closest } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import type { Disposer } from '../lib/motion/env.ts';

export type ButtonState = 'busy' | 'done' | null;

// The aria-disabled each busy button had before it went busy, so leaving busy puts back what the page wrote.
const authored = new WeakMap<HTMLElement, string | null>();

/**
 * Shows a button's progress. Busy swaps the label for a spinner and ignores presses, from the keyboard too; done
 * draws a check; null goes back to the label. Busy sets aria-busy and aria-disabled; leaving it takes aria-busy away
 * and puts back the aria-disabled the button had before, if any.
 */
export function setButtonState(button: HTMLElement, state: ButtonState): void {
  if (state) button.dataset.state = state;
  else delete button.dataset.state;
  if (state === 'busy') {
    if (!authored.has(button)) authored.set(button, button.getAttribute('aria-disabled'));
    button.setAttribute('aria-busy', 'true');
    button.setAttribute('aria-disabled', 'true');
    return;
  }
  button.removeAttribute('aria-busy');
  if (!authored.has(button)) return;
  const own = authored.get(button) ?? null;
  authored.delete(button);
  if (own === null) button.removeAttribute('aria-disabled');
  else button.setAttribute('aria-disabled', own);
}

/**
 * Swallows presses on busy buttons inside `root`, before they reach the button, so a double press never sends twice.
 * Public for pages that wire parts without `enhance()`, which calls it once for the whole page. Returns a function
 * that undoes it.
 */
export function busyGuard(root: Document | HTMLElement = document): Disposer {
  const controller = new AbortController();
  root.addEventListener(
    'click',
    (event) => {
      if (!closest(event.target, '.cz-button[data-state="busy"]')) return;
      event.preventDefault();
      event.stopImmediatePropagation();
    },
    { capture: true, signal: controller.signal },
  );
  return () => controller.abort();
}

/** Wires this component for `enhance()`, once for the whole page. */
export const behavior: Behavior = { attach: busyGuard };
