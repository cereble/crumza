'use client';

import {
  type ComponentProps,
  createContext,
  type ReactElement,
  type ReactNode,
  use,
  useId,
  useLayoutEffect,
  useRef,
} from 'react';
import { cx, useControllable, useFormReset, useMergedRef } from '../lib/react.ts';

/** The label's text, with the description as a second line at the small size. */
function text(children: ReactNode, description: ReactNode): ReactNode {
  if (description === undefined) return children;
  return (
    <span className="cz-check-text">
      {children}
      <small>{description}</small>
    </span>
  );
}

export interface CheckboxProps extends Omit<ComponentProps<'input'>, 'type' | 'checked' | 'defaultChecked'> {
  /** Whether it is checked, when the parent keeps it. */
  readonly checked?: boolean;
  /** Whether it starts checked, when the checkbox keeps its own state, and after a form reset. Default: false. */
  readonly defaultChecked?: boolean;
  readonly onCheckedChange?: (checked: boolean) => void;
  /** Some of a group is checked: a dash in place of the tick. Default: false. */
  readonly indeterminate?: boolean;
  /** A second line at the small size. */
  readonly description?: ReactNode;
}

/**
 * Turns one choice on or off. It squeezes under the finger, fills with a little overshoot and draws its tick;
 * unchecking erases it fast. Native props go to the input; className and style go to the label around it.
 */
export function Checkbox({
  checked,
  defaultChecked = false,
  onCheckedChange,
  indeterminate = false,
  description,
  className,
  style,
  children,
  onChange,
  ref,
  ...props
}: CheckboxProps): ReactElement {
  const own = useRef<HTMLInputElement>(null);
  const merged = useMergedRef(own, ref);
  const [on, setOn] = useControllable(checked, defaultChecked, onCheckedChange);
  useFormReset(own, () => {
    if (checked === undefined) setOn(defaultChecked);
  });
  // Indeterminate is a property with no attribute, and a click clears it, so every render puts it back in step.
  useLayoutEffect(() => {
    if (own.current) own.current.indeterminate = indeterminate;
  });
  return (
    <label className={cx('cz-check', className)} style={style}>
      <span className="cz-box">
        <input
          {...props}
          ref={merged}
          type="checkbox"
          checked={on}
          onChange={(event) => {
            onChange?.(event);
            setOn(event.currentTarget.checked);
          }}
        />
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path className="cz-tick" d="M5 12.5l4.5 4.5L19 7.5" />
          <path className="cz-dash" d="M6 12h12" />
        </svg>
      </span>
      {text(children, description)}
    </label>
  );
}

interface RadioGroupState {
  readonly name: string;
  readonly value: string;
  readonly choose: (value: string) => void;
}

const RadioGroupContext = createContext<RadioGroupState | null>(null);

export interface RadioGroupProps extends Omit<ComponentProps<'fieldset'>, 'name' | 'defaultValue' | 'onChange'> {
  /** The chosen radio's value, when the parent keeps it. */
  readonly value?: string;
  /** The radio chosen at first, when the group keeps its own choice, and after a form reset. */
  readonly defaultValue?: string;
  readonly onValueChange?: (value: string) => void;
  /** The radios' name in a form. Default: one made up for the group. */
  readonly name?: string;
  /** Default: vertical. */
  readonly orientation?: 'vertical' | 'horizontal';
}

/**
 * Picks one of a few choices: a fieldset of radios that share a name, so the arrow keys move between them. Name it
 * with a legend inside, or with aria-label.
 */
export function RadioGroup({
  value,
  defaultValue = '',
  onValueChange,
  name,
  orientation = 'vertical',
  className,
  children,
  ref,
  ...props
}: RadioGroupProps): ReactElement {
  const own = useRef<HTMLFieldSetElement>(null);
  const merged = useMergedRef(own, ref);
  const [current, choose] = useControllable(value, defaultValue, onValueChange);
  useFormReset(own, () => {
    if (value === undefined) choose(defaultValue);
  });
  const made = useId();
  // A new value on every render, so a render after a form reset reaches the radios too.
  const state: RadioGroupState = { name: name ?? made, value: current, choose };
  return (
    <RadioGroupContext value={state}>
      <fieldset
        {...props}
        ref={merged}
        className={cx('cz-radio-group', className)}
        data-orientation={orientation === 'horizontal' ? 'horizontal' : undefined}
      >
        {children}
      </fieldset>
    </RadioGroupContext>
  );
}

export interface RadioProps extends Omit<ComponentProps<'input'>, 'type' | 'value'> {
  /** What this choice stands for: the group's value while it is chosen. */
  readonly value: string;
  /** A second line at the small size. */
  readonly description?: ReactNode;
}

/**
 * One choice of a RadioGroup. The dot pops in with a spring; the one it leaves shrinks away. Radios stay round so
 * they never read as checkboxes. Native props go to the input; className and style go to the label around it.
 */
export function Radio({
  value,
  description,
  className,
  style,
  children,
  name,
  checked,
  onChange,
  ...props
}: RadioProps): ReactElement {
  const group = use(RadioGroupContext);
  return (
    <label className={cx('cz-check', className)} style={style}>
      <span className="cz-box">
        <input
          {...props}
          type="radio"
          value={value}
          name={group ? group.name : name}
          checked={group ? group.value === value : checked}
          onChange={(event) => {
            onChange?.(event);
            if (event.currentTarget.checked) group?.choose(value);
          }}
        />
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle className="cz-dot" cx="12" cy="12" r="5.5" />
        </svg>
      </span>
      {text(children, description)}
    </label>
  );
}
