'use client';

import { type ComponentProps, type ReactNode, useEffect, useId, useLayoutEffect, useReducer, useRef } from 'react';
import { type Glide, glide } from '../lib/motion/glide.ts';
import { cx, useControllable, useFormReset, useLatest, useMergedRef } from '../lib/react.ts';

/** One choice: what it stands for and what it shows. */
export interface SegmentedOption {
  readonly value: string;
  readonly label: ReactNode;
}

export interface SegmentedProps extends Omit<ComponentProps<'div'>, 'defaultValue' | 'onChange'> {
  /** The choices, as value and label pairs. */
  readonly options: readonly SegmentedOption[];
  /** The chosen value, when the parent keeps it. */
  readonly value?: string;
  /** The value chosen at first, when the control keeps its own choice. */
  readonly defaultValue?: string;
  readonly onValueChange?: (value: string) => void;
  /** The radios' name, so the choice is sent with a form. Default: a name of its own. */
  readonly name?: string;
}

/**
 * A segmented control switches between views of the same thing. Each choice is a radio, so the arrow keys move the
 * choice natively; one plate glides to it, stretching as it travels, and squeezes while pressed. Give it an
 * aria-label that names what it switches.
 */
export function Segmented({
  options,
  value,
  defaultValue = '',
  onValueChange,
  name,
  className,
  ref,
  ...props
}: SegmentedProps) {
  const [current, select] = useControllable(value, defaultValue, onValueChange);
  const [redraws, redraw] = useReducer((count: number) => count + 1, 0);
  const made = useId();
  const group = name ?? made;
  const own = useRef<HTMLDivElement>(null);
  const merged = useMergedRef(own, ref);
  const plate = useRef<Glide | null>(null);

  useEffect(() => {
    const root = own.current;
    if (!root) return;
    const glider = glide(root, {
      items: 'label',
      selected: () => root.querySelector('input:checked')?.closest('label'),
    });
    plate.current = glider;
    return () => {
      glider.destroy();
      plate.current = null;
    };
  }, []);
  // The plate follows the choice once React has checked its radio.
  useLayoutEffect(() => {
    plate.current?.select();
  }, [current, redraws]);

  // A form reset puts the radios back as they were first drawn, without a change event. Once it is done, a choice the
  // control keeps goes back to its default, and React draws the radios again from its own state.
  const restore = useLatest((): void => {
    if (value === undefined) select(defaultValue);
    redraw();
  });
  useFormReset(own, () => restore.current());

  return (
    <div {...props} ref={merged} role="radiogroup" className={cx('cz-segmented', className)}>
      {options.map((option) => (
        <label key={option.value}>
          <input
            type="radio"
            name={group}
            value={option.value}
            checked={option.value === current}
            onChange={() => select(option.value)}
          />
          {option.label}
        </label>
      ))}
    </div>
  );
}
