import type { Behavior } from '../lib/enhance.ts';
import { spotlight } from '../lib/motion/effects.ts';

/** Cards that are links or buttons light up under the pointer. Wired once for the whole page. */
export const behavior: Behavior = { attach: (root) => spotlight('a.cz-card, button.cz-card', root) };
