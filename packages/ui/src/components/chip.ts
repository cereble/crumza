import { emit } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import type { Disposer } from '../lib/motion/env.ts';

/** A chip toggles itself; its fill grows from where it was pressed. Follow it with `cz:press`. */
export function chip(root: HTMLElement): Disposer {
  const controller = new AbortController();
  const { signal } = controller;
  root.addEventListener(
    'pointerdown',
    (event) => {
      const rect = root.getBoundingClientRect();
      root.style.setProperty('--cz-cx', `${event.clientX - rect.left}px`);
      root.style.setProperty('--cz-cy', `${event.clientY - rect.top}px`);
    },
    { signal },
  );
  root.addEventListener(
    'click',
    (event) => {
      // A key press grows the fill from the centre.
      if (event.detail === 0) {
        root.style.removeProperty('--cz-cx');
        root.style.removeProperty('--cz-cy');
      }
      const pressed = root.getAttribute('aria-pressed') !== 'true';
      root.setAttribute('aria-pressed', String(pressed));
      emit(root, 'cz:press', { pressed });
    },
    { signal },
  );
  return () => controller.abort();
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior = { selector: '.cz-chip', attach: chip };
