'use client';

import {
  type ChangeEvent,
  type ClipboardEvent,
  type ComponentProps,
  type CompositionEvent,
  type FocusEvent,
  type KeyboardEvent,
  type MouseEvent,
  type ReactElement,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { announce } from '../lib/announce.ts';
import { composing } from '../lib/keys.ts';
import { cx, useControllable, useFormReset, useMergedRef } from '../lib/react.ts';
import { addValues, isEmail, measure, SEPARATORS, type Spot, settle, splitDraft, splitValues } from './chip-list.ts';

export { isEmail, SEPARATORS } from './chip-list.ts';

/** How a chip input checks each value: 'email' for the built-in email check, or a function, true for a good value. */
export type ChipCheck = 'email' | ((value: string) => boolean);

export interface ChipInputProps
  extends Omit<ComponentProps<'input'>, 'value' | 'defaultValue' | 'onChange' | 'type' | 'children'> {
  /** The chips' values, when the parent keeps them. */
  readonly value?: readonly string[];
  /** The values at first, when the field keeps its own. Default: none. */
  readonly defaultValue?: readonly string[];
  /** Called with the new values whenever a chip is added or removed. */
  readonly onValueChange?: (value: string[]) => void;
  /** The keys that turn what is typed into a chip: single characters, and Enter. Default: comma, semicolon, space, Enter. */
  readonly separators?: readonly string[];
  /** Which values are good. A wrong value still becomes a chip, in the danger tone, and the input turns invalid. */
  readonly validate?: ChipCheck;
  /** The name of a chip's remove button, made from its value, in the page's language: Remove asha@example.com, for one. */
  readonly removeLabel: (value: string) => string;
  /**
   * The name of a wrong chip's remove button, so a screen reader hears what the colour shows: Remove sam@, not valid,
   * for one. Left out, it is `removeLabel`'s.
   */
  readonly invalidLabel?: (value: string) => string;
  /** What a screen reader hears as a chip comes, such as asha@example.com added. Left out, nothing is said. */
  readonly addedLabel?: (value: string) => string;
  /** What a screen reader hears as a chip goes, such as asha@example.com removed. Left out, nothing is said. */
  readonly removedLabel?: (value: string) => string;
}

const NONE: readonly string[] = [];
const EMAIL_KEYS = { inputMode: 'email', autoCapitalize: 'off', spellCheck: false } as const;

/**
 * A field where each value typed becomes a chip with a remove button, such as people to invite by email. A separator
 * or leaving the field makes a chip of the text before it; a pasted list becomes chips at once; Backspace in an empty
 * input takes the last chip off; each value appears once, compared without case. Enter never sends the form around
 * it. className and style go to the field; every other prop goes to its input, so a label, a Field and ARIA reach it.
 * With `name`, each chip goes with the input's form as a hidden input of that name, and not while it is disabled.
 * A read-only field keeps its chips: Backspace, the remove buttons and paste change nothing.
 */
export function ChipInput({
  value,
  defaultValue = NONE,
  onValueChange,
  separators = SEPARATORS,
  validate,
  removeLabel,
  invalidLabel = removeLabel,
  addedLabel,
  removedLabel,
  name,
  form,
  required,
  disabled,
  readOnly,
  className,
  style,
  ref,
  onKeyDown,
  onPaste,
  onBlur,
  onCompositionEnd,
  'aria-invalid': ariaInvalid,
  ...props
}: ChipInputProps): ReactElement {
  const [chips, setChips] = useControllable<readonly string[]>(
    value,
    defaultValue,
    onValueChange as ((value: readonly string[]) => void) | undefined,
  );
  const [draft, setDraft] = useState('');
  // A disabled or read-only field keeps its chips; a read-only one still sends them with its form.
  const locked = disabled === true || readOnly === true;
  const field = useRef<HTMLDivElement>(null);
  const own = useRef<HTMLInputElement>(null);
  const merged = useMergedRef(own, ref);
  // Where the chips were drawn just before a change made here, where they rested after the last render, and which
  // chips that render showed.
  const drawn = useRef<Map<HTMLElement, Spot> | null>(null);
  const resting = useRef<Map<HTMLElement, Spot> | null>(null);
  const rendered = useRef(chips);
  // A change made here is said once it shows, by the chips the parent kept, which may not be those asked for.
  const heard = useRef(false);

  const check = validate === 'email' ? isEmail : validate;
  const wrong = (chip: string): boolean => check !== undefined && !check(chip);
  const invalid = chips.some(wrong) ? true : ariaInvalid;

  const change = (next: readonly string[]): void => {
    if (next === chips) return;
    if (field.current) drawn.current = measure(field.current);
    heard.current = true;
    setChips(next);
  };
  const add = (text: string): void => change(addValues(chips, splitValues(text, separators)));
  const take = (chip: string): void => change(chips.filter((other) => other !== chip));

  // The chips move from where they were to where they now lie; the first render shows them in place. A render with the
  // same chips, such as a keystroke's, moves nothing and reads no layout; where the chips rest is measured when they
  // change and when the field changes size, so a reflow since then (a resize, a font loading) is never replayed as
  // motion.
  useLayoutEffect(() => {
    const root = field.current;
    if (!root) return;
    const before = drawn.current ?? resting.current;
    const last = rendered.current;
    drawn.current = null;
    rendered.current = chips;
    const changed = chips.length !== last.length || chips.some((chip, i) => chip !== last[i]);
    if (before && changed) settle(root, before);
    if (changed || !resting.current) resting.current = measure(root, false);
    if (!heard.current) return;
    heard.current = false;
    for (const chip of chips) if (!last.includes(chip) && addedLabel) announce(addedLabel(chip));
    for (const chip of last) if (!chips.includes(chip) && removedLabel) announce(removedLabel(chip));
  });

  useEffect(() => {
    const root = field.current;
    if (!root || typeof ResizeObserver === 'undefined') return;
    const sizes = new ResizeObserver(() => {
      resting.current = measure(root, false);
    });
    sizes.observe(root);
    return () => sizes.disconnect();
  }, []);

  // A form reset brings back the first chips, when the field keeps its own, and empties the text.
  useFormReset(own, () => {
    const back =
      value === undefined &&
      (chips.length !== defaultValue.length || chips.some((chip, i) => chip !== defaultValue[i]));
    if (back) change([...defaultValue]);
    setDraft('');
  });

  const split = (text: string): void => {
    const { done, rest } = splitDraft(text, separators);
    if (done) add(done);
    setDraft(rest);
  };
  // Text an input method is still composing, such as pinyin with spaces in it, is split once it is committed.
  const type = (event: ChangeEvent<HTMLInputElement>): void => {
    if ((event.nativeEvent as InputEvent).isComposing) setDraft(event.currentTarget.value);
    else split(event.currentTarget.value);
  };
  const committed = (event: CompositionEvent<HTMLInputElement>): void => {
    onCompositionEnd?.(event);
    split(event.currentTarget.value);
  };
  const keys = (event: KeyboardEvent<HTMLInputElement>): void => {
    onKeyDown?.(event);
    if (event.defaultPrevented || composing(event.nativeEvent)) return;
    if (event.key === 'Enter') {
      // Enter makes a chip and never sends the form: the form's own button does.
      event.preventDefault();
      if (separators.includes('Enter')) {
        add(draft);
        setDraft('');
      }
    } else if (event.key === 'Backspace' && draft === '' && !event.repeat && !locked) {
      // Held down to erase the text, Backspace stops at the chips: only a fresh press takes the last one off.
      const last = chips.at(-1);
      if (last === undefined) return;
      event.preventDefault();
      take(last);
    }
  };
  const paste = (event: ClipboardEvent<HTMLInputElement>): void => {
    onPaste?.(event);
    if (event.defaultPrevented || locked) return;
    const text = event.clipboardData.getData('text');
    const found = splitValues(text, separators);
    // One plain value goes in as text, to type on from.
    if (found.length === 1 && found[0] === text.trim()) return;
    event.preventDefault();
    const input = event.currentTarget;
    const start = input.selectionStart ?? draft.length;
    const end = input.selectionEnd ?? draft.length;
    add(`${draft.slice(0, start)}${text}${draft.slice(end)}`);
    setDraft('');
  };
  const blur = (event: FocusEvent<HTMLInputElement>): void => {
    onBlur?.(event);
    // Focus that leaves with the window comes back to the input, with its text still there.
    if (document.activeElement === event.currentTarget) return;
    add(draft);
    setDraft('');
  };
  // A press on the field's padding puts the caret in the input.
  const press = (event: MouseEvent<HTMLDivElement>): void => {
    if (event.target !== event.currentTarget || disabled) return;
    event.preventDefault();
    own.current?.focus();
  };

  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: a press on the field's padding only moves focus to its input
    <div ref={field} className={cx('cz-chip-input', className)} style={style} onMouseDown={press}>
      {chips.map((chip) => (
        <span key={chip} className="cz-chip-input-item" data-value={chip} data-invalid={wrong(chip) ? '' : undefined}>
          <span className="cz-chip-input-value">{chip}</span>
          <button
            className="cz-chip-input-remove"
            type="button"
            aria-label={wrong(chip) ? invalidLabel(chip) : removeLabel(chip)}
            disabled={locked}
            // The input keeps focus, and the text in it stays.
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => {
              own.current?.focus();
              take(chip);
            }}
          >
            <svg className="cz-icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M7 7l10 10M17 7L7 17" />
            </svg>
          </button>
          {name ? <input type="hidden" name={name} value={chip} form={form} disabled={disabled} /> : null}
        </span>
      ))}
      <input
        autoComplete="off"
        {...(validate === 'email' ? EMAIL_KEYS : {})}
        {...props}
        ref={merged}
        type="text"
        form={form}
        value={draft}
        disabled={disabled}
        readOnly={readOnly}
        // A required field asks for a chip, not for typed text.
        required={required === true && chips.length === 0}
        aria-invalid={invalid}
        onChange={type}
        onCompositionEnd={committed}
        onKeyDown={keys}
        onPaste={paste}
        onBlur={blur}
      />
    </div>
  );
}
