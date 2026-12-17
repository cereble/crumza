'use client';

import { type ComponentProps, type CSSProperties, type ReactElement, useEffect, useRef, useState } from 'react';
import { slideRange } from '../lib/motion/env.ts';
import { cx, useControllable, useFormReset, useLatest, useMergedRef } from '../lib/react.ts';

/** Where a native range starts when it is given no value: halfway, on a step. */
function halfway(min: number, max: number, step: number): number {
  if (max < min) return min;
  return Number((min + Math.round((max - min) / 2 / step) * step).toFixed(10));
}

export interface SliderProps
  extends Omit<ComponentProps<'input'>, 'type' | 'value' | 'defaultValue' | 'min' | 'max' | 'step' | 'children'> {
  /** Default: 0. */
  readonly min?: number;
  /** Default: 100. */
  readonly max?: number;
  /** Default: 1. */
  readonly step?: number;
  /** The value, when the parent keeps it. */
  readonly value?: number;
  /**
   * The value at first, when the slider keeps its own, and after a form reset. Default: halfway, as a native range
   * starts.
   */
  readonly defaultValue?: number;
  readonly onValueChange?: (value: number) => void;
  /** Shows the value in a bubble above the thumb while it is dragged or moved with keys. Default: true. */
  readonly bubble?: boolean;
}

/**
 * Picks a value from a range: the native range input. It fills up to its thumb, the thumb grows under the finger,
 * and a value bubble springs up above it while it moves. On a touch screen a finger anywhere along it drags the value,
 * a swipe up or down scrolls the page and leaves the value alone, and a tap puts the value where it tapped. Native
 * props go to the input; className and style go to the frame around it.
 */
export function Slider({
  min = 0,
  max = 100,
  step = 1,
  value,
  defaultValue,
  onValueChange,
  bubble = true,
  className,
  style,
  onChange,
  onPointerDown,
  onPointerUp,
  onPointerCancel,
  onLostPointerCapture,
  onBlur,
  onKeyDown,
  ref,
  ...props
}: SliderProps): ReactElement {
  const own = useRef<HTMLInputElement>(null);
  const frame = useRef<HTMLSpanElement>(null);
  const merged = useMergedRef(own, ref);
  const first = defaultValue ?? halfway(min, max, step);
  const [current, setCurrent] = useControllable(value, first, onValueChange);
  useFormReset(own, () => {
    if (value === undefined) setCurrent(first);
  });
  // The bubble shows while the slider is held, and for a moment after it is let go or after the last key.
  const [active, setActive] = useState(false);
  const off = useRef(0);
  useEffect(() => () => window.clearTimeout(off.current), []);
  const show = (): void => {
    window.clearTimeout(off.current);
    setActive(true);
  };
  const hideSoon = (): void => {
    window.clearTimeout(off.current);
    off.current = window.setTimeout(() => setActive(false), 600);
  };
  const fill = Math.min(1, Math.max(0, (current - min) / (max - min || 1)));
  // Where the input lets the pointer through to its frame (touch screens), the frame moves the value.
  const bubbleHooks = useLatest({ press: show, release: hideSoon });
  useEffect(() => {
    const wrap = frame.current;
    const input = own.current;
    if (!wrap || !input) return;
    return slideRange(wrap, input, {
      press: () => bubbleHooks.current.press(),
      release: () => bubbleHooks.current.release(),
    });
  }, [bubbleHooks]);

  return (
    <span
      ref={frame}
      className={cx('cz-slider-wrap', className)}
      style={{ ...style, '--cz-value': fill } as CSSProperties}
      data-active={active ? '' : undefined}
    >
      <input
        {...props}
        ref={merged}
        className="cz-slider"
        type="range"
        min={min}
        max={max}
        step={step}
        value={current}
        onChange={(event) => {
          onChange?.(event);
          setCurrent(event.currentTarget.valueAsNumber);
        }}
        onPointerDown={(event) => {
          onPointerDown?.(event);
          show();
        }}
        onPointerUp={(event) => {
          onPointerUp?.(event);
          hideSoon();
        }}
        onPointerCancel={(event) => {
          onPointerCancel?.(event);
          hideSoon();
        }}
        onLostPointerCapture={(event) => {
          onLostPointerCapture?.(event);
          hideSoon();
        }}
        onBlur={(event) => {
          onBlur?.(event);
          hideSoon();
        }}
        onKeyDown={(event) => {
          onKeyDown?.(event);
          show();
          hideSoon();
        }}
      />
      {/* The input already speaks its value, so the bubble is hidden from screen readers. */}
      {bubble && (
        <output className="cz-slider-bubble" aria-hidden="true">
          {current}
        </output>
      )}
    </span>
  );
}
