import { onBackdrop, onCommand, track } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import { calm, capture, type Disposer } from '../lib/motion/env.ts';
import { SPRING, Spring, Throw } from '../lib/motion/spring.ts';
import { opened } from '../lib/overlays.ts';
import { holdEscape } from './dialog.ts';

// A touch slider receives its pointer events on the wrapper, since the range itself leaves vertical scrolling free.
const interactive =
  'a, button, input, select, textarea, label, [data-cz-slide], [contenteditable], [tabindex]:not([tabindex="-1"])';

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
    size = horizontal ? root.offsetWidth : root.offsetHeight;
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

  // Dragging: positive distance points toward dismissal (down, or toward the inline end).
  let pointer = -1;
  let origin = 0;
  let last = 0;
  let fromHandle = false;
  let decided = false;
  // How fast the hand moves as it lets go, so a flick carries the sheet on at that speed.
  const flight = new Throw();
  const along = (event: PointerEvent): number => {
    const rtl = horizontal && getComputedStyle(root).direction === 'rtl';
    const position = horizontal ? event.clientX : event.clientY;
    return rtl ? -position : position;
  };
  root.addEventListener(
    'pointerdown',
    (event) => {
      const target = event.target as Element;
      const handle = target.closest('.cz-sheet-grabber');
      if (!dismissable()) return;
      if (!handle && (target.closest(interactive) || (!horizontal && root.scrollTop > 0))) return;
      pointer = event.pointerId;
      fromHandle = handle !== null;
      decided = false;
      measure();
      origin = along(event) - drag.value;
      last = along(event);
      flight.clear();
      flight.add(last, event.timeStamp);
      drag.stop();
      capture(root, pointer);
      t.attr(root, 'data-dragging', '');
    },
    { signal },
  );
  root.addEventListener(
    'pointermove',
    (event) => {
      if (event.pointerId !== pointer) return;
      const position = along(event);
      // A finger that first moves up a bottom sheet whose content can scroll means to scroll it, not to drag.
      if (!decided) {
        decided = true;
        const scrolls = root.scrollHeight > root.clientHeight;
        if (event.pointerType === 'touch' && !horizontal && !fromHandle && scrolls && position < last) {
          root.releasePointerCapture(pointer);
          pointer = -1;
          t.attr(root, 'data-dragging', null);
          drag.to(0, SPRING.smooth);
          return;
        }
      }
      last = position;
      flight.add(position, event.timeStamp);
      const distance = position - origin;
      drag.jump(distance < 0 ? distance * 0.2 : distance);
    },
    { signal },
  );
  const release = (event: PointerEvent): void => {
    if (event.pointerId !== pointer) return;
    pointer = -1;
    t.attr(root, 'data-dragging', null);
    const velocity = flight.velocity(event.timeStamp);
    if (drag.value > size * 0.35 || velocity > 700) {
      drag.velocity = velocity;
      void close('drag');
    } else {
      drag.velocity = velocity;
      drag.to(0, SPRING.smooth);
    }
  };
  root.addEventListener('pointerup', release, { signal });
  root.addEventListener('pointercancel', release, { signal });
  // On a touch screen the browser would take a drag for a scroll and cancel it; while the sheet is in hand it may not.
  root.addEventListener(
    'touchmove',
    (event) => {
      if (pointer !== -1) event.preventDefault();
    },
    { passive: false, signal },
  );
  onCommand(
    root,
    (command) => {
      if (command === 'show-modal') {
        open();
        return true;
      }
      if (command === 'close' || (command === 'request-close' && dismissable())) {
        void close();
        return true;
      }
      return command === 'request-close';
    },
    signal,
  );
  root.addEventListener(
    'cancel',
    (event) => {
      if (event.target !== root) return;
      event.preventDefault();
      if (dismissable()) void close('cancel');
    },
    { signal },
  );
  holdEscape(root, dismissable, signal);
  onBackdrop(root, () => dismissable() && void close('cancel'), signal);
  return () => {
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
