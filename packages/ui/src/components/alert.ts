import { emit, noop } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import { calm, type Disposer } from '../lib/motion/env.ts';
import { collapse } from '../lib/motion/layout.ts';

const FOCUSABLE =
  'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])';

function neighbour(alert: HTMLElement): HTMLElement | undefined {
  const all = [...document.querySelectorAll<HTMLElement>(FOCUSABLE)].filter(
    (element) => !alert.contains(element) && element.checkVisibility(),
  );
  const after = all.find((element) => alert.compareDocumentPosition(element) & Node.DOCUMENT_POSITION_FOLLOWING);
  return after ?? all.findLast((element) => alert.compareDocumentPosition(element) & Node.DOCUMENT_POSITION_PRECEDING);
}

/** An alert with a `.cz-alert-close` button folds away when dismissed, and fires `cz:dismiss` first. */
export function alert(root: HTMLElement): Disposer {
  const close = root.querySelector<HTMLButtonElement>('.cz-alert-close');
  if (!close) return noop;
  const controller = new AbortController();
  let dismissed = false;
  close.addEventListener(
    'click',
    async () => {
      if (dismissed) return;
      dismissed = true;
      // The close button leaves with the alert, so focus moves on to what follows it, or what comes before.
      if (root.contains(document.activeElement)) neighbour(root)?.focus();
      emit(root, 'cz:dismiss', {});
      const gap = Number.parseFloat(getComputedStyle(root.parentElement ?? root).rowGap) || 0;
      if (!calm(root)) root.animate({ marginBottom: ['0px', `${-gap}px`] }, { duration: 220, fill: 'forwards' });
      await collapse(root);
      root.remove();
    },
    { signal: controller.signal },
  );
  return () => controller.abort();
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior = { selector: '.cz-alert', attach: alert };
