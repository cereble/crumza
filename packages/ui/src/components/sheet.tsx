'use client';

import { type ComponentProps, useEffect, useRef, useState } from 'react';
import { rtl } from '../lib/dom.ts';
import { calm, capture } from '../lib/motion/env.ts';
import { SPRING, Spring, Throw } from '../lib/motion/spring.ts';
import { opened } from '../lib/overlays.ts';
import { cx, ownEvent, useControllable, useLatest, useMergedRef } from '../lib/react.ts';
import { useModal } from './dialog.tsx';

// A touch slider receives its pointer events on the wrapper, since the range itself leaves vertical scrolling free.
const interactive =
  'a, button, input, select, textarea, label, [data-cz-slide], [contenteditable], [tabindex]:not([tabindex="-1"])';

/** How far the sheet travels to leave: its height, or its width when it comes from the side. */
const sizeOf = (root: HTMLElement, horizontal: boolean): number => (horizontal ? root.offsetWidth : root.offsetHeight);

export interface SheetProps extends Omit<ComponentProps<'dialog'>, 'open'> {
  /** The edge it slides in from: the bottom, or the inline end (the left on a right-to-left page). Default: bottom. */
  readonly side?: 'bottom' | 'end';
  /** Whether it is open, when the parent keeps the state. */
  readonly open?: boolean;
  /** Whether it starts open, when it keeps its own state. Default: false. */
  readonly defaultOpen?: boolean;
  /** Called when it opens or closes. */
  readonly onOpenChange?: (open: boolean) => void;
  /** A drag, Escape and a click outside close it. Default: true. */
  readonly dismissable?: boolean;
}

/**
 * A panel from the edge of the screen. It slides in on a spring. Drag it back to dismiss: it follows the finger,
 * resists past its resting place, the page brightens as it goes, and a quick flick is enough.
 */
export function Sheet({
  side = 'bottom',
  open,
  defaultOpen = false,
  onOpenChange,
  dismissable = true,
  className,
  children,
  onClose,
  onCancel,
  onToggle,
  onBeforeToggle,
  ref,
  ...props
}: SheetProps) {
  const own = useRef<HTMLDialogElement>(null);
  const merged = useMergedRef(own, ref);
  const [shown, setShown] = useControllable(open, defaultOpen, onOpenChange);
  const [dragging, setDragging] = useState(false);
  const horizontal = side === 'end';
  const draggable = useLatest(dismissable);
  // The spring holds how far the sheet is along its way out and writes it to the page; size is how long that way
  // is. The spring is made on first use and lives as long as the component, left to settle when it goes, so the
  // rehearsal unmount of strict mode never freezes a sheet halfway in.
  const size = useRef(0);
  const spring = useRef<Spring | null>(null);
  const springOf = (): Spring => {
    spring.current ??= new Spring(0, {
      onUpdate: (value) => {
        const root = own.current;
        if (!root) return;
        root.style.setProperty('--cz-drag', `${value}px`);
        root.style.setProperty(
          '--cz-drag-progress',
          String(size.current > 0 ? Math.min(1, Math.max(0, value / size.current)) : 0),
        );
      },
    });
    return spring.current;
  };
  const drag = useLatest(springOf);
  // Counts closings: an opening during the slide out takes it back, and the slide that ends then closes nothing.
  const closing = useRef(0);
  const closes = useRef(0);

  // Slides out past its edge, keeping the speed of a flick, then closes.
  const slideOut = async (root: HTMLDialogElement, value: string | undefined): Promise<void> => {
    if (closing.current) return;
    closes.current += 1;
    const mine = closes.current;
    closing.current = mine;
    size.current = sizeOf(root, horizontal);
    const motion = springOf();
    if (!calm(root)) await motion.to(size.current + 8, SPRING.snappy).settled();
    if (closing.current !== mine) return;
    closing.current = 0;
    root.close(value);
    motion.jump(0);
  };
  const modal = useModal(own, {
    open: shown,
    setOpen: setShown,
    dismissable,
    show: (root) => {
      const motion = springOf();
      if (root.open) {
        // Sliding out: it comes back from where it got to.
        closing.current = 0;
        motion.to(0, SPRING.smooth);
        return;
      }
      root.showModal();
      opened(root);
      size.current = sizeOf(root, horizontal);
      if (calm(root)) {
        motion.jump(0);
        return;
      }
      motion.jump(size.current);
      motion.to(0, SPRING.smooth);
    },
    hide: (root, value) => void slideOut(root, value),
  });

  // Dragging: positive distance points toward dismissal (down, or toward the inline end).
  useEffect(() => {
    const root = own.current;
    if (!root) return;
    let pointer = -1;
    let origin = 0;
    let last = 0;
    let fromHandle = false;
    let decided = false;
    // How fast the hand moves as it lets go, so a flick carries the sheet on at that speed.
    const flight = new Throw();
    const motion = drag.current();
    const along = (event: PointerEvent): number => {
      const position = horizontal ? event.clientX : event.clientY;
      return horizontal && rtl(root) ? -position : position;
    };
    const controller = new AbortController();
    const { signal } = controller;
    root.addEventListener(
      'pointerdown',
      (event) => {
        if (!draggable.current) return;
        const target = event.target as Element;
        const handle = target.closest('.cz-sheet-grabber');
        if (!handle && (target.closest(interactive) || (!horizontal && root.scrollTop > 0))) return;
        pointer = event.pointerId;
        fromHandle = handle !== null;
        decided = false;
        size.current = sizeOf(root, horizontal);
        origin = along(event) - motion.value;
        last = along(event);
        flight.clear();
        flight.add(last, event.timeStamp);
        motion.stop();
        capture(root, pointer);
        setDragging(true);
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
            setDragging(false);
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
      pointer = -1;
      setDragging(false);
      const velocity = flight.velocity(event.timeStamp);
      motion.velocity = velocity;
      if (motion.value > size.current * 0.35 || velocity > 700) {
        modal.close('drag');
        // A parent that keeps it open gets it back at rest.
        requestAnimationFrame(() => {
          if (!closing.current && root.open) motion.to(0, SPRING.smooth);
        });
      } else {
        motion.to(0, SPRING.smooth);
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
    return () => controller.abort();
  }, [horizontal, drag, draggable, modal]);

  return (
    <dialog
      {...props}
      ref={merged}
      className={cx('cz-sheet', className)}
      // A dialog or a popover inside this one closes and toggles on its own: those are never this one's events.
      onClose={ownEvent(onClose)}
      onCancel={ownEvent(onCancel)}
      onToggle={ownEvent(onToggle)}
      onBeforeToggle={ownEvent(onBeforeToggle)}
      data-side={horizontal ? 'end' : undefined}
      data-dragging={dragging ? '' : undefined}
    >
      {horizontal || !dismissable ? null : <span className="cz-sheet-grabber" aria-hidden="true" />}
      <div className="cz-sheet-body">{children}</div>
    </dialog>
  );
}
