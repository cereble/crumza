import { combine } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import type { Disposer } from '../lib/motion/env.ts';
import { glide } from '../lib/motion/glide.ts';

/** A segmented control: one plate glides to the checked option. */
export function segmented(root: HTMLElement): Disposer {
  const plate = glide(root, {
    items: 'label',
    selected: () => root.querySelector('input:checked')?.closest('label'),
  });
  const controller = new AbortController();
  const { signal } = controller;
  root.addEventListener('change', () => plate.select(), { signal });
  // A form reset puts the value back without an input event, so this follows once the reset is done.
  let resetting = 0;
  root.closest('form')?.addEventListener(
    'reset',
    () => {
      window.clearTimeout(resetting);
      resetting = window.setTimeout(() => plate.select());
    },
    { signal },
  );
  return combine([() => controller.abort(), () => window.clearTimeout(resetting), plate.destroy]);
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior = { selector: '.cz-segmented', attach: segmented };
