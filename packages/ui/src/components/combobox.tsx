'use client';

import {
  Children,
  type ComponentProps,
  createContext,
  Fragment,
  isValidElement,
  type KeyboardEvent,
  type ReactNode,
  use,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { announce } from '../lib/announce.ts';
import { reveal } from '../lib/dom.ts';
import { composing } from '../lib/keys.ts';
import { byKeyboard, pointerMoved } from '../lib/motion/env.ts';
import { type Glide, glide } from '../lib/motion/glide.ts';
import { cx, useControllable, useFormReset, useLatest, useMergedRef } from '../lib/react.ts';
import { type Choice, first, last, matchAt, settledOn, step } from './option-list.ts';
import { centre, labelIds, type Presenter, presenter } from './select-popup.ts';

/** An option as data: what it stands for, the words it shows, and whether it can be chosen. */
export interface ComboboxItem {
  readonly value: string;
  readonly label: string;
  readonly disabled?: boolean | undefined;
}

/** Where the typed text matches a label: the index the match starts at, or -1 when it does not match. */
export type ComboboxFilter = (label: string, query: string) => number;

/** The default filter: a case-insensitive match anywhere in the label. */
export const contains: ComboboxFilter = matchAt;

/** The words a combobox reads out, in the page's language. */
export interface ComboboxLabels {
  /** The name of the button that opens the list, such as Show options. */
  readonly toggle: string;
}

interface ComboboxState {
  /** The typed text, trimmed: what the options are matched against. Empty when the list opened with none typed. */
  readonly query: string;
  /** Where a label matches the typed text, for the ink. */
  readonly match: ComboboxFilter;
  /** The chosen option's value. */
  readonly value: string;
  /** Which options the typed text shows, by index. */
  readonly shown: readonly boolean[];
  /** The option in hand, by index, while the list is open; -1 for none. */
  readonly active: number;
  /** Whether the keys put it in hand, so it shows keyboard focus. */
  readonly keyed: boolean;
  /** True when no option matches the typed text. */
  readonly empty: boolean;
  readonly indexOf: (value: string) => number;
  readonly idOf: (index: number) => string;
  readonly choose: (index: number) => void;
  readonly activate: (index: number) => void;
}

const ComboboxContext = createContext<ComboboxState | null>(null);

function useCombobox(part: string): ComboboxState {
  const state = use(ComboboxContext);
  if (!state) throw new Error(`<${part}> goes inside <Combobox>.`);
  return state;
}

/** The options given as ComboboxOption children, fragments included, as items. */
function itemsIn(children: ReactNode): ComboboxItem[] {
  const found: ComboboxItem[] = [];
  Children.forEach(children, (child) => {
    if (!isValidElement(child)) return;
    if (child.type === Fragment) found.push(...itemsIn((child.props as { readonly children?: ReactNode }).children));
    else if (child.type === ComboboxOption) {
      const { value, children: label, disabled } = child.props as ComboboxOptionProps;
      found.push({ value, label, disabled });
    }
  });
  return found;
}

export interface ComboboxProps
  extends Omit<ComponentProps<'input'>, 'value' | 'defaultValue' | 'onChange' | 'children'> {
  /** The options, as value and label pairs, `disabled` for one that cannot be chosen. ComboboxOption children work too, and come after these. */
  readonly options?: readonly ComboboxItem[];
  /** The chosen option's value, when the parent keeps it; an empty string for none. */
  readonly value?: string;
  /** The option chosen at first, when the combobox keeps its own choice, and after a form reset. */
  readonly defaultValue?: string;
  /** Called with the chosen option's value, and with an empty string when the field is cleared. */
  readonly onValueChange?: (value: string) => void;
  /**
   * Which options match the typed text, and where the match is inked. With false every option shows, for a page that
   * brings the ones that match itself, as from a server. Default: contains.
   */
  readonly filter?: ComboboxFilter | false;
  /** The words it reads out: the toggle's name. */
  readonly labels: ComboboxLabels;
  /** ComboboxOption elements, directly or in fragments, and a ComboboxEmpty that shows when nothing matches. */
  readonly children?: ReactNode;
}

/**
 * A combobox picks from a long list by typing. The list grows out of the field with the chosen option in hand and
 * filters as you type, inking the part that matches; one plate follows the arrow keys and the pointer, and Enter or a
 * click chooses. With `name`, the chosen value goes with a form in a hidden input; the words typed do not. Leaving the
 * field with words that name no option puts back the chosen option's words, and emptying it clears the value. A value
 * whose options come later, as from a fetch, is kept until they come, and the field then shows its label, also once
 * the options change to ones without it. Every other prop goes to the field, such as `onInput` to follow the typing.
 * Name it with a Field's label, or with aria-label or aria-labelledby; the list takes the same name.
 */
export function Combobox({
  options,
  value,
  defaultValue = '',
  onValueChange,
  filter = contains,
  labels,
  children,
  className,
  disabled,
  name,
  form,
  ref,
  onKeyDown,
  onBlur,
  ...props
}: ComboboxProps) {
  const [current, select] = useControllable(value, defaultValue, onValueChange);
  const items = [...(options ?? []), ...itemsIn(children)];
  const places = new Map<string, number>();
  items.forEach((item, i) => {
    if (!places.has(item.value)) places.set(item.value, i);
  });
  const indexOf = (chosen: string): number => places.get(chosen) ?? -1;
  const labelFor = (chosen: string): string => items[indexOf(chosen)]?.label ?? '';
  // The choice the field follows. Its words stay while its option is out of the options, as when the page brings other
  // ones for each search.
  const [following, setFollowing] = useState<Choice>(() => ({ value: current, label: labelFor(current) }));
  const label = labelFor(current) || (following.value === current ? following.label : '');
  const [text, setText] = useState(label);
  // The field shows the chosen option's label whenever the choice changes, from inside or from the parent, and when
  // the options come or change while the field still shows the label it had, as when they arrive after the value.
  if (following.value !== current || following.label !== label) {
    setFollowing({ value: current, label });
    if (following.value !== current || text === following.label) setText(label);
  }
  // What the options are matched with: the text as typed, and nothing in a list opened without typing, since the chosen
  // option's own words are no search. It stays as the list closes, so no row comes or goes while it fades out.
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const [keyed, setKeyed] = useState(false);

  const base = useId();
  const listId = `${base}-list`;
  // Ids go by place, so any value, in any script, gives each option an id of its own.
  const idOf = (index: number): string => `${base}-option-${index}`;
  const own = useRef<HTMLInputElement>(null);
  const merged = useMergedRef(own, ref);
  const list = useRef<HTMLDivElement>(null);
  // The list takes the field's name. Given none of its own, that is the labels that point at the field, as a Field's
  // label does.
  const named = props['aria-labelledby'] !== undefined || props['aria-label'] !== undefined;
  const fieldId = props.id;
  const [labelled, setLabelled] = useState<string>();
  useLayoutEffect(() => {
    const input = own.current;
    if (named || !input || !fieldId) return;
    setLabelled(labelIds(input).join(' ') || undefined);
  }, [named, fieldId]);
  const plate = useRef<Glide | null>(null);
  const motion = useRef<Presenter | null>(null);
  // How the option in hand comes into view: centred as the list opens, nudged for the keys. The pointer is on it already.
  const scroll = useRef<((option: HTMLElement, popup: HTMLElement) => void) | null>(null);

  const matching = (typed: string): boolean[] =>
    items.map((item) => filter === false || typed === '' || filter(item.label, typed) >= 0);
  const shown = matching(query);
  const usable = (index: number): boolean => shown[index] === true && !items[index]?.disabled;
  // Only an open list has an option in hand; when its options change and that one is gone, the first match is.
  const activeIndex = !open ? -1 : usable(active) ? active : first(items, shown);
  const activeId = activeIndex >= 0 ? idOf(activeIndex) : undefined;
  const empty = !shown.some(Boolean);

  const close = (): void => {
    setOpen(false);
    setActive(-1);
  };
  const openOn = (typed: string, index: number): void => {
    setQuery(typed);
    setOpen(true);
    setKeyed(byKeyboard());
    setActive(index);
  };
  // The keys and the toggle open the list on the chosen option, or on the first match that can be chosen, or with Arrow
  // Up the last.
  const openList = (end: 'first' | 'last' = 'first'): void => {
    if (props.readOnly) return;
    const typed = text === label ? '' : text.trim();
    const chosen = typed === '' ? indexOf(current) : -1;
    scroll.current = centre;
    openOn(
      typed,
      chosen >= 0 && !items[chosen]?.disabled ? chosen : (end === 'first' ? first : last)(items, matching(typed)),
    );
  };
  const choose = (index: number): void => {
    const item = items[index];
    if (!item || item.disabled) return;
    setText(item.label);
    close();
    select(item.value);
  };
  // At either end, the keys go round to the other.
  const move = (by: 1 | -1): void => {
    let next = step(items, activeIndex, by, shown);
    if (next === activeIndex && activeIndex >= 0) next = by > 0 ? first(items, shown) : last(items, shown);
    if (next < 0) return;
    scroll.current = reveal;
    setKeyed(true);
    setActive(next);
  };
  const commit = (): void => {
    const next = settledOn(items, text, { value: current, label });
    setText(next.label);
    select(next.value);
  };
  const keys = (event: KeyboardEvent<HTMLInputElement>): void => {
    onKeyDown?.(event);
    // An Enter that commits text from an input method (Japanese, Chinese, Korean and others) must not also choose.
    if (event.defaultPrevented || composing(event.nativeEvent) || props.readOnly) return;
    switch (event.key) {
      case 'ArrowDown':
      case 'ArrowUp':
        event.preventDefault();
        if (open) move(event.key === 'ArrowDown' ? 1 : -1);
        else openList(event.key === 'ArrowDown' ? 'first' : 'last');
        break;
      case 'Enter':
        if (activeIndex >= 0) {
          event.preventDefault();
          choose(activeIndex);
        } else {
          // The words are settled before the form, if any, is sent.
          close();
          commit();
        }
        break;
      case 'Escape':
        // Escape closes the list, then clears the words and the value; either way it is the combobox's, so a dialog
        // around it stays open. With nothing to close or clear, it is left to the page.
        if (open) {
          event.preventDefault();
          close();
        } else if (text) {
          event.preventDefault();
          setText('');
          select('');
        }
        break;
      case 'Tab':
        close();
        break;
    }
  };

  // The list's springs and placement: under the field, and kept there where script places it.
  const closing = useLatest(close);
  useLayoutEffect(() => {
    const popup = list.current;
    if (!popup) return;
    const made = presenter(
      popup,
      () => own.current,
      () => closing.current(),
    );
    motion.current = made;
    return () => {
      made.destroy();
      motion.current = null;
    };
  }, [closing]);
  useEffect(() => {
    const popup = list.current;
    if (!popup) return;
    const glider = glide(popup, { items: '[role="option"]:not([hidden])' });
    plate.current = glider;
    return () => {
      glider.destroy();
      plate.current = null;
    };
  }, []);
  // The open state shows and hides the list.
  useLayoutEffect(() => {
    if (open) motion.current?.show();
    else void motion.current?.hide();
  }, [open]);
  // The plate goes to the option in hand once the list shows the current matches; with none in hand, it hides. It
  // looks after every render, because ids go by place: other options can come to stand where that one stood.
  const placed = useRef<{ readonly option: HTMLElement | null; readonly query: string }>({ option: null, query: '' });
  useLayoutEffect(() => {
    const popup = list.current;
    const option =
      activeId === undefined ? null : (popup?.querySelector<HTMLElement>(`#${CSS.escape(activeId)}`) ?? null);
    if (option === placed.current.option && query === placed.current.query) return;
    placed.current = { option, query };
    if (option && popup) {
      plate.current?.moveTo(option);
      scroll.current?.(option, popup);
    } else plate.current?.hide();
    scroll.current = null;
  });
  // Nothing matching is said in the page's status region, once each time the list runs out of matches.
  const nothing = open && empty;
  useEffect(() => {
    if (!nothing) return;
    const words = list.current?.querySelector('.cz-option-empty')?.textContent?.trim() ?? '';
    announce(words);
  }, [nothing]);

  // A form reset puts the field back without an input event. Once it is done, a choice the combobox keeps goes back
  // to its default, and the field shows the chosen option's label again.
  const restore = useLatest((): void => {
    close();
    if (value === undefined) select(defaultValue);
    setText(labelFor(value ?? defaultValue));
  });
  useFormReset(own, () => restore.current());

  const state: ComboboxState = {
    query,
    match: filter || contains,
    value: current,
    shown,
    active: activeIndex,
    keyed,
    empty,
    indexOf,
    idOf,
    choose,
    activate: (index) => {
      if (items[index]?.disabled || index === activeIndex) return;
      setKeyed(false);
      setActive(index);
    },
  };
  return (
    <>
      <div className="cz-combobox" data-open={open ? '' : undefined}>
        <input
          {...props}
          ref={merged}
          className={cx('cz-input', className)}
          disabled={disabled}
          form={form}
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={open}
          aria-controls={listId}
          aria-activedescendant={activeId}
          autoComplete="off"
          value={text}
          onChange={(event) => {
            const typed = event.target.value;
            setText(typed);
            if (typed === '') select('');
            scroll.current = reveal;
            openOn(typed.trim(), first(items, matching(typed.trim())));
          }}
          onKeyDown={keys}
          onBlur={(event) => {
            onBlur?.(event);
            close();
            // Focus that leaves with the window comes back to the field, with its words still there.
            if (document.activeElement !== event.currentTarget) commit();
          }}
        />
        <button
          className="cz-combobox-toggle"
          type="button"
          tabIndex={-1}
          aria-label={labels.toggle}
          disabled={disabled}
          // The toggle keeps focus in the field.
          onPointerDown={(event) => event.preventDefault()}
          onClick={() => {
            if (open) {
              close();
              return;
            }
            own.current?.focus();
            openList();
          }}
        >
          <svg className="cz-icon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </button>
        {name ? <input type="hidden" name={name} value={current} form={form} disabled={disabled} /> : null}
      </div>
      <div
        ref={list}
        className="cz-popover cz-listbox"
        id={listId}
        role="listbox"
        popover="manual"
        aria-label={props['aria-label']}
        aria-labelledby={props['aria-labelledby'] ?? labelled}
        // A press on the list keeps focus in the field, so the list stays open for the click that chooses.
        onPointerDown={(event) => event.preventDefault()}
        // Anything else that hides the list closes the combobox too; a late event for a list open again is ignored.
        onToggle={(event) => {
          if (!event.currentTarget.matches(':popover-open')) close();
        }}
      >
        <ComboboxContext value={state}>
          {options?.map((item) => (
            <ComboboxOption key={item.value} value={item.value} disabled={item.disabled}>
              {item.label}
            </ComboboxOption>
          ))}
          {children}
        </ComboboxContext>
      </div>
    </>
  );
}

export interface ComboboxOptionProps extends Omit<ComponentProps<'div'>, 'children'> {
  /** What the option stands for; the combobox reports it when the option is chosen. */
  readonly value: string;
  /** The option's words: what the list shows, what the typed text is matched against, and what the field takes. */
  readonly children: string;
  /** Shown, but it cannot be chosen. Default: false. */
  readonly disabled?: boolean | undefined;
}

/** One option in a combobox's list. The part that matches the typed text is inked. */
export function ComboboxOption({
  value,
  children: label,
  disabled,
  className,
  onClick,
  onPointerMove,
  ...props
}: ComboboxOptionProps) {
  const combobox = useCombobox('ComboboxOption');
  const index = combobox.indexOf(value);
  const { query } = combobox;
  const at = query === '' ? -1 : combobox.match(label, query);
  const end = at + query.length;
  return (
    // biome-ignore lint/a11y/useKeyWithClickEvents: the keys stay on the field, which points at the option in hand
    <div
      {...props}
      id={combobox.idOf(index)}
      className={cx('cz-option', className)}
      role="option"
      tabIndex={-1}
      aria-selected={combobox.value === value}
      aria-disabled={disabled ? true : undefined}
      data-value={value}
      data-active={combobox.keyed && combobox.active === index ? '' : undefined}
      hidden={!combobox.shown[index]}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) combobox.choose(index);
      }}
      onPointerMove={(event) => {
        onPointerMove?.(event);
        // A finger moving over the list is scrolling it, not reaching for this option.
        if (event.pointerType !== 'touch' && pointerMoved(event.nativeEvent)) combobox.activate(index);
      }}
    >
      <span className="cz-option-label">
        {at < 0 ? (
          label
        ) : (
          <>
            {label.slice(0, at)}
            <mark>{label.slice(at, end)}</mark>
            {label.slice(end)}
          </>
        )}
      </span>
      <svg className="cz-icon cz-option-check" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 12.5l4.5 4.5L19 7.5" />
      </svg>
    </div>
  );
}

/**
 * What the list says when nothing matches the typed text. It shows in the list, and is said in the page's status
 * region, since a list holds options only.
 */
export function ComboboxEmpty({ className, ...props }: ComponentProps<'div'>) {
  const combobox = useCombobox('ComboboxEmpty');
  return <div {...props} className={cx('cz-option-empty', className)} aria-hidden="true" hidden={!combobox.empty} />;
}
