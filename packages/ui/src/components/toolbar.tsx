'use client';

import { type ComponentProps, useEffect, useRef } from 'react';
import { glide } from '../lib/motion/glide.ts';
import { cx, useMergedRef } from '../lib/react.ts';
import { useTooltips } from './tooltip.tsx';

export interface ToolbarProps extends ComponentProps<'div'> {}

/**
 * A row of quiet icon buttons. One plate glides to the button under the pointer or keyboard focus, and one tooltip
 * names each button that carries `data-tip`.
 */
export function Toolbar({ className, ref, ...props }: ToolbarProps) {
  const own = useRef<HTMLDivElement>(null);
  const merged = useMergedRef(own, ref);
  useEffect(() => {
    const host = own.current;
    if (!host) return;
    return glide(host, { items: '.cz-button' }).destroy;
  }, []);
  useTooltips(own);
  return <div {...props} ref={merged} className={cx('cz-toolbar', className)} data-tips="" />;
}
