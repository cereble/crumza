'use client';

import { type ComponentProps, type ReactElement, useLayoutEffect, useRef } from 'react';
import { roll } from '../lib/motion/effects.ts';
import { cx, useMergedRef } from '../lib/react.ts';

export interface CountProps extends Omit<ComponentProps<'span'>, 'children'> {
  /** The number shown, such as unread messages. When it changes, the count bumps and the number rolls to it. */
  readonly value: number | string;
}

/** A small round count. A new number rolls in from the side it came from while the count bumps. */
export function Count({ value, className, ref, ...props }: CountProps): ReactElement {
  const own = useRef<HTMLSpanElement>(null);
  const merged = useMergedRef(own, ref);
  // The number of the last commit, for the roll to start from.
  const shown = useRef<string | null>(null);

  useLayoutEffect(() => {
    const element = own.current;
    const next = String(value);
    const previous = shown.current;
    shown.current = next;
    if (!element || previous === null || previous === next) return;
    // React has already written the new number; the roll takes over from the old one before it paints.
    element.dataset.value = previous;
    void roll(element, next);
    element.dataset.bump = '';
    const settle = window.setTimeout(() => delete element.dataset.bump, 90);
    return () => {
      window.clearTimeout(settle);
      delete element.dataset.bump;
    };
  }, [value]);

  return (
    <span {...props} ref={merged} className={cx('cz-count', className)}>
      {value}
    </span>
  );
}
