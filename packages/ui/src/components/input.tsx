'use client';

import {
  type ChangeEvent,
  type ComponentProps,
  createContext,
  type ReactElement,
  type ReactNode,
  type Ref,
  use,
  useCallback,
  useRef,
  useState,
} from 'react';
import { cx, useFormReset, useMergedRef } from '../lib/react.ts';

type Control = HTMLInputElement | HTMLTextAreaElement;

/** Empties the input a clear button sits in. */
const ClearContext = createContext<(() => void) | null>(null);

interface InputParts {
  /** An icon at the start, inside the field: an svg. */
  readonly leading?: ReactNode;
  /** At the end, inside the field: a key hint (`kbd.cz-kbd`), an `InputClear`, or both. */
  readonly trailing?: ReactNode;
}

export interface TextInputProps extends ComponentProps<'input'>, InputParts {
  /** A textarea that grows with its text. Default: false. */
  readonly multiline?: false;
}

export interface TextAreaProps extends ComponentProps<'textarea'>, InputParts {
  /** A textarea that grows with its text. */
  readonly multiline: true;
}

/** An input's props, or a textarea's with `multiline`. */
export type InputProps = TextInputProps | TextAreaProps;

const isEmpty = (value: unknown): boolean => value === undefined || value === null || String(value) === '';

/**
 * A text input, or with `multiline` a textarea that grows with its text: filled, deeper on hover, lighter on focus,
 * tinted when invalid. Native props go to the input; with a leading or trailing part, className and style go to the
 * group around it.
 */
export function Input(props: InputProps): ReactElement {
  const { multiline, leading, trailing, className, style, onChange, ref, ...rest } = props;
  const own = useRef<Control>(null);
  const merged = useMergedRef<Control>(own, ref as Ref<Control> | undefined);
  const grouped = leading !== undefined || trailing !== undefined;
  const controlled = rest.value !== undefined;
  // Whether there is text, for the clear button: from the value when the parent keeps it, from typing otherwise.
  const [typedEmpty, setTypedEmpty] = useState(() => isEmpty(rest.defaultValue));
  const empty = controlled ? isEmpty(rest.value) : typedEmpty;

  // A form reset puts the first text back without an input event, so the clear button looks again once it has.
  useFormReset(own, () => setTypedEmpty(own.current?.value === ''));

  const clear = useCallback((): void => {
    const control = own.current;
    // A read-only or disabled field keeps its text.
    if (!control || control.readOnly || control.disabled) return;
    // React keeps its own copy of the value, so the empty value goes in through the native setter: React then takes
    // the input event as a change and calls onChange, whether the parent keeps the value or not.
    Object.getOwnPropertyDescriptor(Object.getPrototypeOf(control), 'value')?.set?.call(control, '');
    control.dispatchEvent(new Event('input', { bubbles: true }));
    control.focus();
  }, []);

  const change = (event: ChangeEvent<Control>): void => {
    (onChange as ((event: ChangeEvent<Control>) => void) | undefined)?.(event);
    if (!controlled) setTypedEmpty(event.currentTarget.value === '');
  };
  const wired = {
    ref: merged,
    className: cx('cz-input', grouped ? undefined : className),
    style: grouped ? undefined : style,
    onChange: change,
  };
  const control = multiline ? (
    <textarea {...(rest as ComponentProps<'textarea'>)} {...wired} />
  ) : (
    <input {...(rest as ComponentProps<'input'>)} {...wired} />
  );
  if (!grouped) return control;
  return (
    <ClearContext value={clear}>
      <span className={cx('cz-input-group', className)} style={style} data-empty={empty ? '' : undefined}>
        {leading}
        {control}
        {trailing}
      </span>
    </ClearContext>
  );
}

export interface InputClearProps extends ComponentProps<'button'> {
  /** The button's name, for what it clears, such as Clear search, in the page's language. */
  readonly 'aria-label': string;
}

/**
 * A button for an input's trailing part: it empties the input and puts focus back, unless the input is read-only or
 * disabled. It shows only while there is text. Name it with aria-label for what it clears, such as "Clear search".
 */
export function InputClear({ className, onClick, children, ...props }: InputClearProps): ReactElement {
  const clear = use(ClearContext);
  return (
    <button
      type="button"
      {...props}
      className={cx('cz-input-clear', className)}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) clear?.();
      }}
    >
      {children ?? (
        <svg className="cz-icon" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" />
        </svg>
      )}
    </button>
  );
}
