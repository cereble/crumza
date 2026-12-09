import type { Behavior } from '../lib/enhance.ts';
import { tooltips } from '../lib/motion/tooltips.ts';

/**
 * Tooltips for a group (`data-tips` on the toolbar, avatar group or rail that holds the items): one tip moves
 * between the items instead of each item showing its own. `data-tips="end"` puts it beside the items, for a rail
 * at the edge of a window.
 */
export const behavior: Behavior = {
  selector: '[data-tips]',
  attach: (element) => tooltips(element, { side: element.dataset.tips === 'end' ? 'end' : 'top' }).destroy,
};
