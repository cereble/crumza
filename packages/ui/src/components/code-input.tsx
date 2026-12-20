'use client';

import { type ComponentProps, type CSSProperties, useEffect, useRef, useState } from 'react';
import { announce } from '../lib/announce.ts';
import { shake } from '../lib/motion/effects.ts';
import { useFormReset, useLatest, useMergedRef } from '../lib/react.ts';

/** The verdict on a full code. */
export type CodeState = 'done' | 'error';

/** The words a code input says, in the page's language. */
export interface CodeInputLabels {
  /** Said to a screen reader when a code is wrong, such as "That code is not right. Try again." */
  readonly error: string;
}

export interface CodeInputProps
  extends Omit<ComponentProps<'input'>, 'value' | 'defaultValue' | 'onChange' | 'maxLength' | 'children'> {
  /** How many characters the code has, one cell each. Default: 6. */
  readonly length?: number;
  /** Called with the full code when it is typed or pasted, once for each code. */
  readonly onComplete?: (code: string) => void;
  /**
   * The verdict on the full code: done turns it green; error shakes it, then clears it for another try. Set it back
   * to null while a new code is checked.
   */
  readonly state?: CodeState | null;
  /** The code at first. A full one is not reported. */
  readonly defaultValue?: string;
  /** The words it says: `error` is said to a screen reader when a code is wrong. */
  readonly labels?: CodeInputLabels;
}

/**
 * A code input takes a one-time code: one real input under a row of cells, so paste and one-time-code autofill work,
 * and each character pops into its cell. With inputMode numeric, the default, it takes digits only. Every other prop
 * goes to the input; name it with aria-label.
 */
export function CodeInput({
  length = 6,
  onComplete,
  state = null,
  defaultValue = '',
  labels,
  inputMode = 'numeric',
  autoComplete = 'one-time-code',
  ref,
  onFocus,
  onBlur,
  onPointerUp,
  'aria-invalid': ariaInvalid,
  ...props
}: CodeInputProps) {
  const own = useRef<HTMLInputElement>(null);
  const merged = useMergedRef(own, ref);
  const root = useRef<HTMLDivElement>(null);
  const clean = (text: string): string =>
    (inputMode === 'numeric' ? text.replace(/\D/g, '') : text.replace(/\s/g, '')).slice(0, length);
  const [code, setCode] = useState(() => clean(defaultValue));
  const [focused, setFocused] = useState(false);
  const full = code.length === length;
  // A wrong code is invalid until it is edited or cleared.
  const wrong = state === 'error' && full;
  const words = labels?.error;

  // A wrong code shakes, then clears for another try, and a screen reader hears that it was wrong. Editing or clearing
  // the code ends its error.
  useEffect(() => {
    const element = root.current;
    if (state !== 'error' || !full || !element) return;
    if (words) announce(words);
    let live = true;
    let timer = 0;
    void shake(element).then(() => {
      if (live) timer = window.setTimeout(() => setCode(''), 500);
    });
    return () => {
      live = false;
      window.clearTimeout(timer);
    };
  }, [state, full, words]);

  // A form reset puts the input back without an input event. Once it is done, the cells show the code from the start
  // again, which is not reported.
  const restore = useLatest((): void => setCode(clean(defaultValue)));
  useFormReset(own, () => restore.current());

  // The caret stays at the end, where the next character goes.
  const toEnd = (): void => {
    const input = own.current;
    input?.setSelectionRange(input.value.length, input.value.length);
  };

  return (
    <div
      ref={root}
      className="cz-code"
      data-state={state === 'error' && !full ? undefined : (state ?? undefined)}
      data-focus={focused ? '' : undefined}
    >
      <input
        {...props}
        ref={merged}
        inputMode={inputMode}
        autoComplete={autoComplete}
        aria-invalid={wrong ? true : ariaInvalid}
        value={code}
        onChange={(event) => {
          const next = clean(event.target.value);
          setCode(next);
          // Reported from the typing or the paste itself, so a code that is full from the start never is.
          if (next.length === length && next !== code) onComplete?.(next);
        }}
        onFocus={(event) => {
          onFocus?.(event);
          setFocused(true);
          toEnd();
        }}
        onBlur={(event) => {
          onBlur?.(event);
          setFocused(false);
        }}
        onPointerUp={(event) => {
          onPointerUp?.(event);
          toEnd();
        }}
      />
      {Array.from({ length }, (_, place) => place).map((place) => (
        <span
          key={place}
          className="cz-code-cell"
          aria-hidden="true"
          data-active={place === code.length ? '' : undefined}
          style={{ '--cz-index': String(place) } as CSSProperties}
        >
          {/* A new character is a new glyph, so it pops in, also where it replaces another. */}
          {code[place] ? <span key={code[place]}>{code[place]}</span> : null}
        </span>
      ))}
    </div>
  );
}
