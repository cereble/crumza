import { emit, noop, track } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import { cancelAnimations } from '../lib/motion/animate.ts';
import { calm, type Disposer } from '../lib/motion/env.ts';
import { collapse } from '../lib/motion/layout.ts';
import { nextFocus } from './alert-focus.ts';

/**
 * An alert with a `.cz-alert-close` button folds away when dismissed, and fires `cz:dismiss` first. Disposed before
 * the fold ends, it stays on the page as it was.
 */
export function alert(root: HTMLElement): Disposer {
  const close = root.querySelector<HTMLButtonElement>('.cz-alert-close');
  if (!close) return noop;
  const controller = new AbortController();
  const { signal } = controller;
  // What the fold changes on the alert, put back if the alert is disposed before it has gone.
  const t = track(signal);
  let dismissed = false;
  close.addEventListener(
    'click',
    async () => {
      if (dismissed) return;
      dismissed = true;
      // The close button leaves with the alert, so focus moves on to what follows it, or what comes before.
      if (root.contains(document.activeElement)) nextFocus(root)?.focus();
      emit(root, 'cz:dismiss', {});
      const gap = Number.parseFloat(getComputedStyle(root.parentElement ?? root).rowGap) || 0;
      t.style(root, 'overflow', 'hidden');
      signal.addEventListener('abort', () => cancelAnimations(root), { once: true });
      // The fold starts first, since it stops whatever runs on the alert as it starts; the gap after it then closes
      // with it, so the alerts below move up in one motion.
      const folding = collapse(root);
      if (!calm(root)) root.animate({ marginBottom: ['0px', `${-gap}px`] }, { duration: 220, fill: 'forwards' });
      await folding;
      if (!signal.aborted) root.remove();
    },
    { signal },
  );
  return () => controller.abort();
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior = { selector: '.cz-alert', attach: alert };
