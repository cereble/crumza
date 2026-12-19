import { onBackdrop, onCommand } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import { calm, capture, type Disposer } from '../lib/motion/env.ts';
import { SPRING, Spring, Throw } from '../lib/motion/spring.ts';

// A touch slider receives its pointer events on the wrapper, since the range itself leaves vertical scrolling free.
const interactive =
  'a, button, input, select, textarea, label, [data-cz-slide], [contenteditable], [tabindex]:not([tabindex="-1"])';

/**
 * A sheet (`dialog.cz-sheet`, from the bottom or with `data-side="end"`) slides in on a spring. Drag it back to
 * dismiss: it follows the finger, resists past its resting place, the page brightens as it goes, and a quick flick
 * is enough.
 */
export function sheet(root: HTMLDialogElement): Disposer {
  const horizontal = root.dataset.side === 'end';
  let size = 0;
  const drag = new Spring(0, {
    onUpdate: (value) => {
      root.style.setProperty('--cz-drag', `${value}px`);
      root.style.setProperty('--cz-drag-progress', String(size > 0 ? Math.min(1, Math.max(0, value / size)) : 0));
    },
  });
  const measure = (): void => {
    size = horizontal ? root.offsetWidth : root.offsetHeight;
  };
  const open = (): void => {
    if (root.open) return;
    root.showModal();
    measure();
    if (calm(root)) {
      drag.jump(0);
      return;
    }
    drag.jump(size);
    drag.to(0, SPRING.smooth);
  };
  let closing = false;
  const close = async (value?: string): Promise<void> => {
    if (!root.open || closing) return;
    closing = true;
    measure();
    if (!calm(root)) await drag.to(size + 8, SPRING.snappy).settled();
    root.close(value);
    drag.jump(0);
    closing = false;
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
  const controller = new AbortController();
  const { signal } = controller;
  root.addEventListener(
    'pointerdown',
    (event) => {
      const target = event.target as Element;
      const handle = target.closest('.cz-sheet-grabber');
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
      root.dataset.dragging = '';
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
          delete root.dataset.dragging;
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
    delete root.dataset.dragging;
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
      if (command === 'close' || command === 'request-close') {
        void close();
        return true;
      }
      return false;
    },
    signal,
  );
  root.addEventListener(
    'cancel',
    (event) => {
      event.preventDefault();
      void close('cancel');
    },
    { signal },
  );
  onBackdrop(root, () => void close('cancel'), signal);
  return () => {
    controller.abort();
    drag.stop();
  };
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior = {
  selector: 'dialog.cz-sheet',
  attach: (element) => sheet(element as HTMLDialogElement),
};
