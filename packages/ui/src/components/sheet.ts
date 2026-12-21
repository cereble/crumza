import { onModalRequest, track } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import { calm, type Disposer } from '../lib/motion/env.ts';
import { SPRING, Spring } from '../lib/motion/spring.ts';
import { opened } from '../lib/overlays.ts';
import { dragSheet, travelOf } from './sheet-drag.ts';

/**
 * A sheet (`dialog.cz-sheet`, from the bottom or with `data-side="end"`) slides in on a spring. Drag it back to
 * dismiss: it follows the finger, resists past its resting place, the page brightens as it goes, and a quick flick
 * is enough. Opening it again while it slides out takes it back. `data-no-dismiss` keeps it open on a drag, Escape
 * (however often it is pressed) and a click outside, for a sheet that needs an answer.
 */
export function sheet(root: HTMLDialogElement): Disposer {
  const horizontal = root.dataset.side === 'end';
  const dismissable = (): boolean => !root.hasAttribute('data-no-dismiss');
  let size = 0;
  const controller = new AbortController();
  const { signal } = controller;
  // What the sheet writes on itself goes back on dispose, even mid-drag; a frame after that writes nothing.
  const t = track(signal);
  const drag = new Spring(0, {
    onUpdate: (value) => {
      t.style(root, '--cz-drag', `${value}px`);
      t.style(root, '--cz-drag-progress', String(size > 0 ? Math.min(1, Math.max(0, value / size)) : 0));
    },
  });
  const measure = (): void => {
    size = travelOf(root, horizontal);
  };
  // Counts closings, so one taken back by an opening never closes the sheet when its slide ends.
  let closing = 0;
  let closes = 0;
  const open = (): void => {
    if (root.open) {
      // Sliding out: it comes back from where it got to.
      if (!closing) return;
      closing = 0;
      drag.to(0, SPRING.smooth);
      return;
    }
    root.showModal();
    opened(root);
    measure();
    if (calm(root)) {
      drag.jump(0);
      return;
    }
    drag.jump(size);
    drag.to(0, SPRING.smooth);
  };
  const close = async (value?: string): Promise<void> => {
    if (!root.open || closing) return;
    closes += 1;
    const mine = closes;
    closing = mine;
    measure();
    if (!calm(root)) await drag.to(size + 8, SPRING.snappy).settled();
    if (closing !== mine) return;
    closing = 0;
    root.close(value);
    drag.jump(0);
  };

  const letGo = dragSheet(root, {
    horizontal,
    motion: drag,
    dismissable,
    onHold: (held) => {
      if (held) measure();
      t.attr(root, 'data-dragging', held ? '' : null);
    },
    onDismiss: () => void close('drag'),
  });
  onModalRequest(root, { open, close: (value) => void close(value), dismissable }, signal);
  return () => {
    letGo();
    drag.stop();
    closing = 0;
    controller.abort();
  };
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior = {
  selector: 'dialog.cz-sheet',
  attach: (element) => sheet(element as HTMLDialogElement),
};
