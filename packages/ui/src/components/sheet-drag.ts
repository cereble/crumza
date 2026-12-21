import { rtl } from '../lib/dom.ts';
import { capture, type Disposer } from '../lib/motion/env.ts';
import { SPRING, type Spring, Throw } from '../lib/motion/spring.ts';

/*
 * How a sheet is dragged back to dismiss it, shared by the plain HTML behaviour and the React component so both feel
 * the same in the hand.
 */

// A press on one of these is for it, not for the sheet. A touch slider receives its pointer events on the wrapper,
// since the range itself leaves vertical scrolling free.
const INTERACTIVE =
  'a, button, input, select, textarea, label, [data-cz-slide], [contenteditable], [tabindex]:not([tabindex="-1"])';

/** How far a sheet travels to leave: its height, or its width when it comes from the side. */
export const travelOf = (root: HTMLElement, horizontal: boolean): number =>
  horizontal ? root.offsetWidth : root.offsetHeight;

export interface SheetDragOptions {
  /** It comes from the inline end rather than the bottom. */
  readonly horizontal: boolean;
  /** Holds how far the sheet is along its way out. */
  readonly motion: Spring;
  /** Whether a drag may take it, asked at each press. */
  readonly dismissable: () => boolean;
  /** Runs as a hand takes the sheet, with true, and as it lets go, with false. */
  readonly onHold: (held: boolean) => void;
  /** Runs when it was let go far enough out, or flicked: the sheet closes, going on at the hand's speed. */
  readonly onDismiss: () => void;
}

/**
 * Drags a sheet toward its edge: it follows the hand, resists past its resting place, and goes back or leaves as it is
 * let go. One pointer holds it at a time. Returns a function that ends the drag and stops listening.
 */
export function dragSheet(root: HTMLElement, options: SheetDragOptions): Disposer {
  const { horizontal, motion } = options;
  // Positive distance points toward dismissal: down, or toward the inline end.
  let sign = 1;
  let pointer = -1;
  let origin = 0;
  let last = 0;
  let size = 0;
  let fromHandle = false;
  let decided = false;
  // How fast the hand moves as it lets go, so a flick carries the sheet on at that speed.
  const flight = new Throw();
  const along = (event: PointerEvent): number => (horizontal ? event.clientX : event.clientY) * sign;
  const controller = new AbortController();
  const { signal } = controller;
  const letGo = (): void => {
    pointer = -1;
    options.onHold(false);
  };
  root.addEventListener(
    'pointerdown',
    (event) => {
      if (event.button !== 0 || pointer !== -1 || !options.dismissable()) return;
      const target = event.target as Element;
      const handle = target.closest('.cz-sheet-grabber');
      if (!handle && (target.closest(INTERACTIVE) || (!horizontal && root.scrollTop > 0))) return;
      pointer = event.pointerId;
      fromHandle = handle !== null;
      decided = false;
      size = travelOf(root, horizontal);
      sign = horizontal && rtl(root) ? -1 : 1;
      last = along(event);
      origin = last - motion.value;
      flight.clear();
      flight.add(last, event.timeStamp);
      motion.stop();
      capture(root, pointer);
      options.onHold(true);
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
          letGo();
          root.releasePointerCapture(event.pointerId);
          motion.to(0, SPRING.smooth);
          return;
        }
      }
      last = position;
      flight.add(position, event.timeStamp);
      const distance = position - origin;
      motion.jump(distance < 0 ? distance * 0.2 : distance);
    },
    { signal },
  );
  const release = (event: PointerEvent): void => {
    if (event.pointerId !== pointer) return;
    letGo();
    const velocity = flight.velocity(event.timeStamp);
    motion.velocity = velocity;
    if (motion.value > size * 0.35 || velocity > 700) options.onDismiss();
    else motion.to(0, SPRING.smooth);
  };
  // A lost capture ends the drag too, so the sheet never stays in a hand that has gone.
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture'] as const) {
    root.addEventListener(type, release, { signal });
  }
  // On a touch screen the browser would take a drag for a scroll and cancel it; while the sheet is in hand it may not.
  root.addEventListener(
    'touchmove',
    (event) => {
      if (pointer !== -1) event.preventDefault();
    },
    { passive: false, signal },
  );
  return () => controller.abort();
}
