import type { Behavior } from '../lib/enhance.ts';
import { cx } from '../lib/util.ts';

export const behavior: Behavior = {
  selector: '.cz-button',
  attach: (element) => {
    element.className = cx(element.className, 'is-ready');
    return () => {};
  },
};
