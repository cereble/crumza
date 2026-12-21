'use client';

import {
  type ComponentProps,
  type KeyboardEvent,
  type ReactElement,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
} from 'react';
import { announce } from '../lib/announce.ts';
import { cx, useControllable, useFormReset, useMergedRef } from '../lib/react.ts';
import { measure, type Spot, settle } from './chip-list.ts';
import { chooseAll, clearAll, flatten, labelFor, removable, type SelectItem, toggle } from './option-list.ts';
import { triggerNames, useListbox, useTriggerLabels } from './select.tsx';

export type { SelectGroup, SelectItem, SelectOption } from './option-list.ts';

export interface MultiSelectProps
  extends Omit<ComponentProps<'button'>, 'value' | 'defaultValue' | 'onChange' | 'children' | 'type'> {
  /** The options, in order, and groups of them under a heading: `{ label, options }`. */
  readonly options: readonly SelectItem[];
  /** The chosen values, when the parent keeps them. */
  readonly value?: readonly string[];
  /** The values chosen at first, when the select keeps its own, and after a form reset. Default: none. */
  readonly defaultValue?: readonly string[];
  /** Called with every chosen value, in the order the chips show them, whenever one is added or taken off. */
  readonly onValueChange?: (value: string[]) => void;
  /** What the field says while nothing is chosen. */
  readonly placeholder?: string;
  /** Each value goes with a form under this name, as a hidden input in its chip. */
  readonly name?: string;
  /** The form will not send without at least one value. Default: false. */
  readonly required?: boolean;
  /** A search field above the options that filters them as you type. Default: false. */
  readonly search?: boolean;
  /** The search field's name and placeholder, in the page's language, such as Search. Needed with `search`. */
  readonly searchLabel?: string;
  /** What the list says when nothing matches the search, such as No matches. Needed with `search`. */
  readonly emptyLabel?: string;
  /** Select all and Clear under the options, for the options a search shows. Default: false. */
  readonly actions?: boolean;
  /** The words of the button that chooses every option shown, such as Select all. Needed with `actions`. */
  readonly selectAllLabel?: string;
  /** The words of the button that takes them off, such as Clear. Needed with `actions`. */
  readonly clearLabel?: string;
  /** The name of a chip's remove button, made from the option's words: Remove Design, for one. */
  readonly removeLabel: (label: string) => string;
  /**
   * How many are chosen, in words, such as 2 chosen: the field shows them, and a screen reader hears them after each
   * change.
   */
  readonly countLabel: (count: number) => string;
}

const NONE: readonly string[] = [];
const noop = (): void => {};

/**
 * Picks any number of options. The chosen ones sit in the field as chips, which pop in, slide and shrink away as the
 * chip input's do while the field grows with its rows; the list stays open while you choose and each option's tick
 * draws in. Backspace on the field takes the last chip off. className and style go to the `.cz-multi-select` around
 * it; every other prop goes to the trigger, so a label, a field and ARIA reach it.
 */
export function MultiSelect({
  options,
  value,
  defaultValue = NONE,
  onValueChange,
  placeholder = '',
  name,
  required = false,
  disabled = false,
  search = false,
  searchLabel,
  emptyLabel,
  actions = false,
  selectAllLabel,
  clearLabel,
  removeLabel,
  countLabel,
  className,
  style,
  id,
  ref,
  onKeyDown,
  onClick,
  onMouseDown,
  form,
  'aria-labelledby': labelledBy,
  'aria-label': ariaLabel,
  ...props
}: MultiSelectProps): ReactElement {
  const flat = flatten(options);
  const [values, setValues] = useControllable<readonly string[]>(
    value,
    defaultValue,
    onValueChange as ((value: readonly string[]) => void) | undefined,
  );
  const own = useRef<HTMLButtonElement>(null);
  const merged = useMergedRef(own, ref);
  const root = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLDivElement>(null);
  const base = useId();
  const triggerId = id ?? `${base}-trigger`;
  const wordsId = `${base}-value`;
  const labels = useTriggerLabels(own, triggerId);
  const names = triggerNames(labels, { labelledBy, label: ariaLabel, id: triggerId }, wordsId);
  // Where the chips were drawn just before a change made here, where they rested after the last render, and which
  // values that render showed.
  const drawn = useRef<Map<HTMLElement, Spot> | null>(null);
  const resting = useRef<Map<HTMLElement, Spot> | null>(null);
  const rendered = useRef(values);
  // A change made here is announced once it shows, by the values the parent kept, which may not be those asked for.
  const heard = useRef(false);

  const change = (next: readonly string[], announce = true): void => {
    if (next.length === values.length && next.every((chosen, i) => chosen === values[i])) return;
    if (field.current) drawn.current = measure(field.current);
    heard.current = announce;
    setValues(next);
  };
  const listbox = useListbox({
    items: options,
    multiple: true,
    isChosen: (candidate) => values.includes(candidate),
    onPick: (option) => change(toggle(values, option.value)),
    search,
    searchLabel,
    emptyLabel,
    disabled,
    root,
    anchor: field,
    trigger: own,
    listName: names.list,
    footer: actions
      ? (list) => (
          <div className="cz-select-actions">
            <button
              type="button"
              className="cz-button"
              data-variant="ghost"
              data-size="sm"
              data-action="all"
              onClick={() => change(chooseAll(list.options, values, list.shown))}
            >
              {selectAllLabel}
            </button>
            <button
              type="button"
              className="cz-button"
              data-variant="ghost"
              data-size="sm"
              data-action="clear"
              onClick={() => change(clearAll(list.options, values, list.shown))}
            >
              {clearLabel}
            </button>
          </div>
        )
      : undefined,
  });

  // The chips move from where they were to where they now lie; the first render shows them in place. A render with
  // the same values, such as each pointer move over the options, moves nothing and reads no layout; where the chips
  // rest is measured when they change and when the field changes size, so a reflow since then is never replayed as
  // motion. A change made here is said once it shows, in the page's one status region; nothing is said as the page
  // loads.
  useLayoutEffect(() => {
    const element = field.current;
    if (!element) return;
    const before = drawn.current ?? resting.current;
    const last = rendered.current;
    drawn.current = null;
    rendered.current = values;
    const changed = values.length !== last.length || values.some((chosen, i) => chosen !== last[i]);
    if (before && changed) settle(element, before);
    if (changed || !resting.current) resting.current = measure(element, false);
    if (heard.current) {
      heard.current = false;
      if (changed) announce(countLabel(values.length));
    }
  });
  useEffect(() => {
    const element = field.current;
    if (!element || typeof ResizeObserver === 'undefined') return;
    const sizes = new ResizeObserver(() => {
      resting.current = measure(element, false);
    });
    sizes.observe(element);
    return () => sizes.disconnect();
  }, []);
  // A form reset puts back the values chosen at first, when the select keeps its own.
  useFormReset(own, () => {
    if (value === undefined) change(defaultValue, false);
  });

  // Backspace on the trigger takes the last chip off.
  const keys = (event: KeyboardEvent<HTMLButtonElement>): void => {
    onKeyDown?.(event);
    if (event.defaultPrevented) return;
    if (event.key === 'Backspace' && !event.repeat) {
      const last = values.findLast((chosen) => removable(flat, chosen));
      if (last !== undefined) {
        event.preventDefault();
        change(values.filter((chosen) => chosen !== last));
      }
      return;
    }
    listbox.handlers.onKeyDown(event);
  };

  return (
    <div ref={root} className={cx('cz-multi-select', className)} style={style}>
      <div ref={field} className="cz-multi-select-field">
        <button
          type="button"
          {...props}
          ref={merged}
          id={triggerId}
          form={form}
          className="cz-multi-select-trigger"
          role="combobox"
          aria-haspopup="listbox"
          aria-expanded={listbox.open}
          aria-controls={listbox.listId}
          aria-activedescendant={listbox.activeId}
          aria-labelledby={names.trigger}
          aria-label={ariaLabel}
          aria-required={required ? true : undefined}
          disabled={disabled}
          onKeyDown={keys}
          onClick={(event) => {
            onClick?.(event);
            if (!event.defaultPrevented) listbox.handlers.onClick();
          }}
          onMouseDown={(event) => {
            onMouseDown?.(event);
            listbox.handlers.onMouseDown(event);
          }}
        >
          <span className="cz-select-value" id={wordsId} data-placeholder={values.length > 0 ? undefined : ''}>
            {values.length > 0 ? countLabel(values.length) : placeholder}
          </span>
        </button>
        {values.map((chosen) => {
          const label = labelFor(flat, chosen);
          return (
            <span key={chosen} className="cz-chip-input-item" data-value={chosen}>
              <span className="cz-chip-input-value">{label}</span>
              <button
                className="cz-chip-input-remove"
                type="button"
                tabIndex={-1}
                aria-label={removeLabel(label)}
                disabled={disabled || !removable(flat, chosen)}
                // Focus stays where it is.
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => change(values.filter((other) => other !== chosen))}
              >
                <svg className="cz-icon" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7 7l10 10M17 7L7 17" />
                </svg>
              </button>
              {name ? <input type="hidden" name={name} value={chosen} form={form} disabled={disabled} /> : null}
            </span>
          );
        })}
      </div>
      {listbox.popup}
      {required ? (
        <input
          className="cz-select-proxy"
          tabIndex={-1}
          aria-hidden="true"
          required
          value={values.join(',')}
          form={form}
          disabled={disabled}
          onChange={noop}
          onFocus={() => own.current?.focus()}
        />
      ) : null}
    </div>
  );
}
