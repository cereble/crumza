'use client';

import { type ComponentProps, type RefObject, useEffect, useRef } from 'react';
import { tooltips } from '../lib/motion/tooltips.ts';
import { useMergedRef } from '../lib/react.ts';

/** Where a group's tip sits: above its item, or beside it on the inline end, for a rail at the edge of a window. */
export type TooltipSide = 'top' | 'end';

/**
 * One tooltip for a group: the items inside the element in `ref` that carry `data-tip` share one tip, which glides
 * from item to item and resizes to each name. It waits `delay` ms on the first hover (450 by default), then follows
 * at once; keyboard focus shows it at once and Escape hides it. `side` puts it above the items (the default) or
 * beside them. The tip is made on mount and taken away on unmount.
 */
export function useTooltips(ref: RefObject<HTMLElement | null>, delay?: number, side?: TooltipSide): void {
  useEffect(() => {
    const host = ref.current;
    if (!host) return;
    return tooltips(host, { ...(delay === undefined ? {} : { delay }), ...(side === undefined ? {} : { side }) })
      .destroy;
  }, [ref, delay, side]);
}

export interface TooltipGroupProps extends ComponentProps<'div'> {
  /** Wait before the first tip shows, in milliseconds. Default: 450. */
  readonly delay?: number;
  /** Above the items, or beside them on the inline end, as `data-tips="end"` does in plain HTML. Default: top. */
  readonly side?: TooltipSide;
}

/**
 * A group whose items name themselves with `data-tip`, such as a row of icon buttons or avatars: neighbours share one
 * tooltip that glides between them. A toolbar is such a group already.
 */
export function TooltipGroup({ delay, side, ref, ...props }: TooltipGroupProps) {
  const own = useRef<HTMLDivElement>(null);
  const merged = useMergedRef(own, ref);
  useTooltips(own, delay, side);
  return <div {...props} ref={merged} data-tips={side === 'end' ? 'end' : ''} />;
}
