'use client';

import { type ComponentProps, useEffect, useRef, useState } from 'react';
import { calm } from '../lib/motion/env.ts';
import { SPRING, Spring } from '../lib/motion/spring.ts';
import { opened } from '../lib/overlays.ts';
import { cx, ownEvent, useControllable, useLatest, useMergedRef } from '../lib/react.ts';
import { useModal } from './dialog.tsx';
import { dragSheet, travelOf } from './sheet-drag.ts';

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
    size.current = travelOf(root, horizontal);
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
      size.current = travelOf(root, horizontal);
      if (calm(root)) {
        motion.jump(0);
        return;
      }
      motion.jump(size.current);
      motion.to(0, SPRING.smooth);
    },
    hide: (root, value) => void slideOut(root, value),
  });

  useEffect(() => {
    const root = own.current;
    if (!root) return;
    const motion = drag.current();
    return dragSheet(root, {
      horizontal,
      motion,
      dismissable: () => draggable.current,
      onHold: (held) => {
        if (held) size.current = travelOf(root, horizontal);
        setDragging(held);
      },
      onDismiss: () => {
        modal.close('drag');
        // A parent that keeps it open gets it back at rest.
        requestAnimationFrame(() => {
          if (!closing.current && root.open) motion.to(0, SPRING.smooth);
        });
      },
    });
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
