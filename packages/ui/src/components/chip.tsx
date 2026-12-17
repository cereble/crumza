'use client';

import type { ComponentProps, MouseEvent, PointerEvent } from 'react';
import { cx, useControllable } from '../lib/react.ts';

export interface ChipProps extends ComponentProps<'button'> {
  /** Whether the chip is on, when the parent keeps it. */
  readonly pressed?: boolean;
  /** Whether the chip starts on, when it keeps its own state. Default: false. */
  readonly defaultPressed?: boolean;
  /** Called with the new state. */
  readonly onPressedChange?: (pressed: boolean) => void;
}

/**
 * A small toggle, mostly for filters. The ink fill grows from where it was pressed, or from the centre after a key,
 * and a check slides in.
 */
export function Chip({
  pressed,
  defaultPressed = false,
  onPressedChange,
  type = 'button',
  className,
  children,
  onPointerDown,
  onClick,
  ...props
}: ChipProps) {
  const [on, setOn] = useControllable(pressed, defaultPressed, onPressedChange);

  // The fill grows from the point pressed.
  const point = (event: PointerEvent<HTMLButtonElement>): void => {
    onPointerDown?.(event);
    const chip = event.currentTarget;
    const rect = chip.getBoundingClientRect();
    chip.style.setProperty('--cz-cx', `${event.clientX - rect.left}px`);
    chip.style.setProperty('--cz-cy', `${event.clientY - rect.top}px`);
  };
  const press = (event: MouseEvent<HTMLButtonElement>): void => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    // A key press grows the fill from the centre.
    if (event.detail === 0) {
      event.currentTarget.style.removeProperty('--cz-cx');
      event.currentTarget.style.removeProperty('--cz-cy');
    }
    setOn(!on);
  };

  return (
    <button
      {...props}
      type={type}
      className={cx('cz-chip', className)}
      aria-pressed={on}
      onPointerDown={point}
      onClick={press}
    >
      <svg className="cz-chip-check" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 12.5l4.5 4.5L19 7.5" />
      </svg>
      {children}
    </button>
  );
}
