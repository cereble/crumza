'use client';

import { type ComponentProps, type MouseEvent, useEffect, useLayoutEffect, useRef } from 'react';
import { animate, cancelAnimations } from '../lib/motion/animate.ts';
import { trackInput } from '../lib/motion/env.ts';
import { SPRING, springEasing } from '../lib/motion/spring.ts';
import { cx, useMergedRef } from '../lib/react.ts';

export type ButtonState = 'idle' | 'busy' | 'done';

export interface ButtonProps extends ComponentProps<'button'> {
  /** Solid for the one main action, soft for the rest, ghost in toolbars. Default: solid. */
  readonly variant?: 'solid' | 'soft' | 'ghost';
  /** Default: primary. */
  readonly tone?: 'primary' | 'neutral' | 'danger' | 'success' | 'warning' | 'info';
  /**
   * sm, md or lg: 24, 28 or 32 px tall at the default desktop density, and 28, 32 or 40 px at comfortable density
   * (`data-cz-density="comfortable"`, and touch screens). Default: md.
   */
  readonly size?: 'sm' | 'md' | 'lg';
  /**
   * Busy swaps the label for a spinner and ignores presses, from the keyboard too; done draws a check. The width
   * springs between the labels. Default: idle.
   */
  readonly state?: ButtonState;
  /** A small move of the icon on hover: toward where it goes, a turn, or a tilt. */
  readonly motion?: 'nudge' | 'turn' | 'tilt';
  /** A square button that holds only an icon; name it with aria-label. */
  readonly icon?: boolean;
}

/**
 * A button. Pressing sinks it fast; letting go springs it back with a touch of overshoot. With `state`, it shows
 * progress in place: a spinner while busy, then a check.
 */
export function Button({
  variant,
  tone,
  size,
  state,
  motion,
  icon = false,
  type = 'button',
  className,
  children,
  onClick,
  ref,
  ...props
}: ButtonProps) {
  const own = useRef<HTMLButtonElement>(null);
  const merged = useMergedRef(own, ref);
  const busy = state === 'busy';
  // So a press shows from the first frame on iOS too, which draws :active only where a touch listener waits.
  useEffect(trackInput, []);

  // The width at the end of the last commit, so a change of state can spring from it to the new label's width.
  const width = useRef<number | null>(null);
  useLayoutEffect(() => {
    const element = own.current;
    if (!element || state === undefined) return;
    cancelAnimations(element);
    const from = width.current;
    const to = element.offsetWidth;
    width.current = to;
    if (from !== null && Math.abs(from - to) >= 1) {
      void animate(element, { width: [`${from}px`, `${to}px`] }, springEasing(SPRING.snappy));
    }
  }, [state]);
  useLayoutEffect(() => {
    const element = own.current;
    if (element && element.getAnimations().length === 0) width.current = element.offsetWidth;
  });

  const press = (event: MouseEvent<HTMLButtonElement>): void => {
    if (busy) {
      event.preventDefault();
      return;
    }
    onClick?.(event);
  };

  return (
    <button
      {...props}
      ref={merged}
      type={type}
      className={cx('cz-button', className)}
      data-variant={variant}
      data-tone={tone}
      data-size={size}
      data-state={state === 'busy' || state === 'done' ? state : undefined}
      data-icon-motion={motion}
      data-icon={icon ? '' : undefined}
      aria-busy={busy || undefined}
      aria-disabled={busy || props['aria-disabled'] || undefined}
      onClick={press}
    >
      {state === undefined ? (
        children
      ) : (
        <span className="cz-button-label">
          <svg className="cz-button-done" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
          {children}
        </span>
      )}
    </button>
  );
}
