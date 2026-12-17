'use client';

import {
  type AriaAttributes,
  type ComponentProps,
  cloneElement,
  Fragment,
  isValidElement,
  type ReactElement,
  type ReactNode,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react';
import { shake } from '../lib/motion/effects.ts';
import { cx, useMergedRef } from '../lib/react.ts';

// The control a person uses, in the order it comes: a select's trigger before its hidden value (as in field.ts).
const CONTROL = '[role="combobox"], input:not([type="hidden"]), textarea, select';

/** What a field hands its control: the id its label points at, what describes it, and whether it is invalid. */
interface ControlProps {
  readonly id?: string | undefined;
  readonly 'aria-describedby'?: string | undefined;
  readonly 'aria-invalid'?: AriaAttributes['aria-invalid'];
}

/** True when a node shows something, so `hint={ready && 'Text'}` leaves no empty hint behind. */
const shown = (node: ReactNode): boolean => node !== undefined && node !== null && node !== false && node !== '';

export interface FieldProps extends ComponentProps<'div'> {
  /** Text above the control, which names it. */
  readonly label?: ReactNode;
  /** Text under the control, which describes it. */
  readonly hint?: ReactNode;
  /**
   * What is wrong with the value. While it is set, it slides open under the control and describes it, and the
   * control turns invalid: tinted, and shaken once. Cleared, it folds away.
   */
  readonly error?: ReactNode;
}

/**
 * A label, one control, a hint and an error, spaced as one. The field hands its one child an id for the label, the
 * hint and the error as its description, and aria-invalid while there is an error. Input, Select and Slider pass them
 * to their native control, and so does a plain input, select or textarea.
 */
export function Field({ label, hint, error, className, children, ref, ...props }: FieldProps): ReactElement {
  const own = useRef<HTMLDivElement>(null);
  const merged = useMergedRef(own, ref);
  const base = useId();
  const invalid = shown(error);
  // The last error stays in place while it folds away.
  const [last, setLast] = useState(error);
  if (invalid && error !== last) setLast(error);

  const control = isValidElement<ControlProps>(children) && children.type !== Fragment ? children : null;
  const id = control?.props.id ?? `${base}-control`;
  const hintId = shown(hint) ? `${base}-hint` : undefined;
  const errorId = `${base}-error`;
  const describedBy = [control?.props['aria-describedby'], hintId, invalid ? errorId : undefined]
    .filter(Boolean)
    .join(' ');

  // Turning invalid shakes the control once; an error that is there from the start does not.
  const wasInvalid = useRef(invalid);
  useEffect(() => {
    if (invalid && !wasInvalid.current) {
      const target = own.current?.querySelector(CONTROL);
      if (target) void shake(target);
    }
    wasInvalid.current = invalid;
  }, [invalid]);

  return (
    <div {...props} ref={merged} className={cx('cz-field', className)}>
      {shown(label) && (
        <label className="cz-field-label" htmlFor={id}>
          {label}
        </label>
      )}
      {control
        ? cloneElement(control, {
            id,
            'aria-describedby': describedBy || undefined,
            'aria-invalid': control.props['aria-invalid'] ?? (invalid || undefined),
          })
        : children}
      {hintId && (
        <span className="cz-field-hint" id={hintId}>
          {hint}
        </span>
      )}
      {/* Always there, so the first error slides open too. */}
      <span className="cz-field-reveal">
        <span className="cz-field-error" id={errorId}>
          {invalid ? error : last}
        </span>
      </span>
    </div>
  );
}
