import type { Behavior } from '../lib/enhance.ts';
import type { Disposer } from '../lib/motion/env.ts';
import { glide } from '../lib/motion/glide.ts';

/** A toolbar of quiet icon buttons sharing one plate. */
export function toolbar(root: HTMLElement): Disposer {
  return glide(root, { items: '.cz-button' }).destroy;
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior = { selector: '.cz-toolbar', attach: toolbar };
