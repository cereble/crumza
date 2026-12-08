import { type ComponentProps, type ReactElement, useRef } from 'react';
import { cx, useControllable, useFormReset, useMergedRef } from '../lib/react.ts';

export interface SelectOption {
  readonly value: string;
  readonly label: string;
  readonly disabled?: boolean;
}

export interface SelectProps
  extends Omit<ComponentProps<'select'>, 'value' | 'defaultValue' | 'multiple' | 'children'> {
  /** The choices, in order: value and label pairs. */
  readonly options: readonly SelectOption[];
  /** The chosen option's value, when the parent keeps it. */
  readonly value?: string;
  /**
   * The option chosen at first, when the select keeps its own choice, and after a form reset. Default: the first
   * option that is enabled.
   */
  readonly defaultValue?: string;
  readonly onValueChange?: (value: string) => void;
}

/**
 * Picks one option from a list: the native select, styled. In Chrome the list grows out of the field and its options
 * settle in one after another; elsewhere it is the system list. Native props go to the select; className and style go
 * to the frame around it, which draws the chevron.
 */
export function Select({
  options,
  value,
  defaultValue,
  onValueChange,
  className,
  style,
  onChange,
  ref,
  ...props
}: SelectProps): ReactElement {
  const own = useRef<HTMLSelectElement>(null);
  const merged = useMergedRef(own, ref);
  const first = defaultValue ?? options.find((option) => !option.disabled)?.value ?? '';
  const [current, choose] = useControllable(value, first, onValueChange);
  // A reset picks the first option natively, as React marks none as the default; the render after it puts the choice back.
  useFormReset(own, () => {
    if (value === undefined) choose(first);
  });
  return (
    <span className={cx('cz-select', className)} style={style}>
      <select
        {...props}
        ref={merged}
        className="cz-input"
        value={current}
        onChange={(event) => {
          onChange?.(event);
          choose(event.currentTarget.value);
        }}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value} disabled={option.disabled}>
            {option.label}
          </option>
        ))}
      </select>
    </span>
  );
}
