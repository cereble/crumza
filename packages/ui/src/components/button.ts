import { closest } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import type { Disposer } from '../lib/motion/env.ts';

export type ButtonState = 'busy' | 'done' | null;

/**
 * Shows a button's progress. Busy swaps the label for a spinner and ignores presses, from the keyboard too; done
 * draws a check; null goes back to the label.
 */
export function setButtonState(button: HTMLElement, state: ButtonState): void {
  if (state) button.dataset.state = state;
  else delete button.dataset.state;
  if (state === 'busy') button.setAttribute('aria-busy', 'true');
  else button.removeAttribute('aria-busy');
  if (state === 'busy') button.setAttribute('aria-disabled', 'true');
  else button.removeAttribute('aria-disabled');
}

/** Swallows presses on busy buttons, once for the whole page. */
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
