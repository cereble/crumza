import { track } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import { roll } from '../lib/motion/effects.ts';
import type { Disposer } from '../lib/motion/env.ts';
import { glide } from '../lib/motion/glide.ts';

/**
 * A status bar: one plate under the pointer for its buttons, and items marked `data-roll` roll to a new value when
 * their text changes, however the app changes it.
 */
export function statusbar(root: HTMLElement): Disposer {
  const t = track();
  const plate = glide(root, { items: 'button.cz-status-item' });
  let rolling = false;
  const watcher = new MutationObserver((records) => {
    if (rolling) return;
    const items = new Set<HTMLElement>();
    for (const record of records) {
      const node = record.target;
      const item = (node instanceof HTMLElement ? node : node.parentElement)?.closest<HTMLElement>('[data-roll]');
      if (item) items.add(item);
    }
    // A roll swaps the item's children itself; those changes are its own and are let pass.
    rolling = true;
    for (const item of items) void roll(item, item.textContent ?? '');
    queueMicrotask(() => {
      watcher.takeRecords();
      rolling = false;
    });
  });
  // What a rolling item shows now, so its first roll starts from it. A roll marks the item too; both go on dispose,
  // whatever the item shows by then.
  for (const item of root.querySelectorAll<HTMLElement>('[data-roll]')) {
    t.attr(item, 'data-value', item.textContent ?? '');
    t.toggle(item, 'cz-roll', item.classList.contains('cz-roll'));
  }
  watcher.observe(root, { subtree: true, characterData: true, childList: true });
  return () => {
    watcher.disconnect();
    plate.destroy();
    t();
  };
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior = { selector: '.cz-statusbar', attach: statusbar };
