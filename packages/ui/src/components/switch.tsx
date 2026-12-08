import { type ComponentProps, type ReactElement, useRef } from 'react';
import { cx, useControllable, useFormReset, useMergedRef } from '../lib/react.ts';

export interface SwitchProps extends Omit<ComponentProps<'input'>, 'type' | 'checked' | 'defaultChecked'> {
  /** Whether it is on, when the parent keeps it. */
  readonly checked?: boolean;
  /** Whether it starts on, when the switch keeps its own state, and after a form reset. Default: false. */
  readonly defaultChecked?: boolean;
  readonly onCheckedChange?: (checked: boolean) => void;
  /** Greys it out and ignores presses. Default: false. */
  readonly disabled?: boolean;
}

/**
 * Turns a setting on at once. The tone sweeps in behind the thumb; the thumb stretches while it is held and lands
 * with a small overshoot. Native props go to the input; className and style go to the label around it.
 */
export function Switch({
  checked,
  defaultChecked = false,
  onCheckedChange,
  disabled = false,
  className,
  style,
  children,
  onChange,
  ref,
  ...props
}: SwitchProps): ReactElement {
  const own = useRef<HTMLInputElement>(null);
  const merged = useMergedRef(own, ref);
  const [on, setOn] = useControllable(checked, defaultChecked, onCheckedChange);
  useFormReset(own, () => {
    if (checked === undefined) setOn(defaultChecked);
  });
  return (
    <label className={cx('cz-switch', className)} style={style}>
      <input
        {...props}
        ref={merged}
        type="checkbox"
        // biome-ignore lint/a11y/useAriaPropsForRole: a native checkbox exposes its checked state; aria-checked is not allowed on it
        role="switch"
        checked={on}
        disabled={disabled}
        onChange={(event) => {
          onChange?.(event);
          setOn(event.currentTarget.checked);
        }}
      />
      {children}
    </label>
  );
}
