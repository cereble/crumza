'use client';

import {
  type ComponentProps,
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
  type ReactElement,
  type ReactNode,
  type RefObject,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { closest, composing, reveal } from '../lib/dom.ts';
import { byKeyboard } from '../lib/motion/env.ts';
import { type Glide, glide } from '../lib/motion/glide.ts';
import { cx, useControllable, useFormReset, useLatest, useMergedRef } from '../lib/react.ts';
import {
  first,
  flatten,
  isGroup,
  last,
  matchAt,
  type SelectItem,
  type SelectOption,
  shownFor,
  step,
  TYPING_PAUSE,
  typeahead,
  typedSoFar,
} from './option-list.ts';
import {
  centre,
  focusFromLabels,
  labelIds,
  OPTION,
  type Presenter,
  presenter,
  swapLabel,
  wantsSheet,
} from './select-popup.ts';

export type { SelectGroup, SelectItem, SelectOption } from './option-list.ts';

/** Where opening puts the option in hand: on the chosen one, or on the first or the last. */
export type ListboxStart = 'chosen' | 'first' | 'last';

/** How far the keys move the option in hand. */
const STEPS: Readonly<Record<string, number>> = { ArrowDown: 1, ArrowUp: -1, PageDown: 10, PageUp: -10 };

const printable = (event: KeyboardEvent): boolean =>
  event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey;

/** A shown row's place, for its entrance. */
const place = (index: number): CSSProperties => ({ '--cz-index': index }) as CSSProperties;

const noop = (): void => {};

export interface ListboxOptions {
  /** The options, and groups of them. */
  readonly items: readonly SelectItem[];
  /** A multi select's list: the options are toggled, and the list stays open. */
  readonly multiple: boolean;
  /** True for a value that is chosen. */
  readonly isChosen: (value: string) => boolean;
  /** An option is picked, by a click, Enter or Space; `keyboard` is true for a key. */
  readonly onPick: (option: SelectOption, keyboard: boolean) => void;
  /** A search field above the options, with its name and the words it says when nothing matches. */
  readonly search: boolean;
  readonly searchLabel: string | undefined;
  readonly emptyLabel: string | undefined;
  readonly disabled: boolean;
  /** The element around the trigger and the popup: a press or focus outside it closes the list. */
  readonly root: RefObject<HTMLElement | null>;
  /** What the popup hangs under: the trigger, or a multi select's field. */
  readonly anchor: RefObject<HTMLElement | null>;
  readonly trigger: RefObject<HTMLButtonElement | null>;
  /** The list's name: the labels' ids, or the trigger's aria-label. */
  readonly listName: { readonly 'aria-labelledby'?: string | undefined; readonly 'aria-label'?: string | undefined };
  /** What goes under the options, such as a multi select's actions, drawn from the options and what a search shows. */
  readonly footer?:
    | ((list: { readonly options: readonly SelectOption[]; readonly shown: readonly boolean[] }) => ReactNode)
    | undefined;
}

/** What the trigger does, from `useListbox`. */
export interface ListboxHandlers {
  readonly onKeyDown: (event: KeyboardEvent<HTMLButtonElement>) => void;
  readonly onClick: () => void;
  readonly onMouseDown: (event: MouseEvent<HTMLButtonElement>) => void;
}

export interface Listbox {
  readonly open: boolean;
  /** Opens the list. */
  readonly show: (start?: ListboxStart) => void;
  /** Closes the list; with `focus`, focus goes back to the trigger. */
  readonly close: (focus?: boolean) => void;
  /** The options in order, and which of them a search shows. */
  readonly options: readonly SelectOption[];
  readonly shown: readonly boolean[];
  /** The list's id, for the trigger's aria-controls. */
  readonly listId: string;
  /** The option in hand while the trigger has focus, for its aria-activedescendant. */
  readonly activeId: string | undefined;
  readonly handlers: ListboxHandlers;
  /** The popup, to render inside `root`. */
  readonly popup: ReactElement;
}

/**
 * The list a select and a multi select open, as a hook: the popup to render, and the role, state and handlers for the
 * trigger. It opens on Enter, Space, the arrow keys, a typed letter or a click, as a list under the anchor or as a
 * sheet on a narrow touch screen. The keys, typing and the pointer move one plate; a search filters the options and
 * inks what matches.
 */
export function useListbox(config: ListboxOptions): Listbox {
  const { items, multiple, isChosen, onPick, search, disabled, root, anchor, trigger } = config;
  const options = flatten(items);
  const [open, setOpen] = useState(false);
  const [sheet, setSheet] = useState(false);
  const [active, setActive] = useState<string | undefined>(undefined);
  // Whether the keys put the option in hand, which then shows keyboard focus; the pointer's gets the plate only.
  const [keyed, setKeyed] = useState(false);
  const [query, setQuery] = useState('');
  // Whether the search field has focus: then it, not the trigger, points at the option in hand.
  const [inSearch, setInSearch] = useState(false);
  const shown = shownFor(options, query);
  const base = useId();
  const listId = `${base}-list`;
  const idOf = (index: number): string => `${base}-option-${index}`;
  const popupRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const plate = useRef<Glide | null>(null);
  const motion = useRef<Presenter | null>(null);
  const typed = useRef({ word: '', at: 0 });
  // Keys bring the option in hand into view; the pointer is already on it.
  const scroll = useRef(false);
  const activeIndex = active === undefined ? -1 : options.findIndex((option) => option.value === active);
  const activeId = open && activeIndex >= 0 && shown[activeIndex] ? idOf(activeIndex) : undefined;

  const show = (start: ListboxStart = 'chosen', from: { query?: string; index?: number } = {}): void => {
    if (open || disabled) return;
    const text = from.query ?? '';
    const visible = shownFor(options, text);
    const chosen = options.findIndex((option, i) => isChosen(option.value) && !option.disabled && visible[i]);
    const index =
      from.index !== undefined && from.index >= 0
        ? from.index
        : text !== '' || start === 'first'
          ? first(options, visible)
          : start === 'last'
            ? last(options, visible)
            : chosen >= 0
              ? chosen
              : first(options, visible);
    setQuery(text);
    setActive(options[index]?.value);
    setKeyed(byKeyboard());
    setSheet(wantsSheet());
    setOpen(true);
  };
  const close = (focus = false): void => {
    typed.current.word = '';
    setOpen(false);
    // Focus left in a popup going inert would drop to the page, so it goes back to the trigger.
    if (focus || popupRef.current?.contains(document.activeElement)) trigger.current?.focus({ preventScroll: true });
  };
  const closing = useLatest(close);
  const pick = (option: SelectOption | undefined, keyboard: boolean): void => {
    if (!option || option.disabled) return;
    setActive(option.value);
    onPick(option, keyboard);
  };
  const go = (index: number): void => {
    const option = options[index];
    if (!option) return;
    scroll.current = true;
    setKeyed(true);
    setActive(option.value);
  };
  // Typing a few letters moves to the option they start; a pause starts the word again.
  const typeWord = (event: KeyboardEvent): string => {
    const word = typedSoFar(typed.current.word, event.key, event.timeStamp - typed.current.at);
    typed.current = { word, at: event.timeStamp };
    return word;
  };
  const keys = (event: KeyboardEvent<HTMLElement>): void => {
    if (event.defaultPrevented || composing(event.nativeEvent)) return;
    const typing = event.currentTarget === searchRef.current;
    if (!open) {
      if (typing) return;
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(event.key)) {
        event.preventDefault();
        show();
      } else if (event.key === 'Home' || event.key === 'End') {
        event.preventDefault();
        show(event.key === 'Home' ? 'first' : 'last');
      } else if (printable(event)) {
        // With a search, the letter starts it; without, it moves to an option.
        event.preventDefault();
        if (search && !wantsSheet()) show('chosen', { query: event.key });
        else {
          const from = options.findIndex((option) => isChosen(option.value));
          show('chosen', { index: typeahead(options, typeWord(event), from) });
        }
      }
      return;
    }
    const by = STEPS[event.key];
    if (event.key === 'ArrowUp' && event.altKey) {
      event.preventDefault();
      if (!multiple && activeIndex >= 0) pick(options[activeIndex], true);
      else close(true);
    } else if (by !== undefined) {
      event.preventDefault();
      go(step(options, activeIndex, by, shown));
    } else if ((event.key === 'Home' || event.key === 'End') && !typing) {
      event.preventDefault();
      go(event.key === 'Home' ? first(options, shown) : last(options, shown));
    } else if (event.key === 'Enter') {
      event.preventDefault();
      pick(options[activeIndex], true);
    } else if (event.key === ' ' && !typing) {
      event.preventDefault();
      // A space inside a word being typed is part of it, as in New York.
      if (typed.current.word && event.timeStamp - typed.current.at <= TYPING_PAUSE) {
        const index = typeahead(options, typeWord(event), activeIndex, shown);
        if (index >= 0) go(index);
      } else pick(options[activeIndex], true);
    } else if (event.key === 'Escape') {
      event.preventDefault();
      close(true);
    } else if (!typing && printable(event)) {
      event.preventDefault();
      const index = typeahead(options, typeWord(event), activeIndex, shown);
      if (index >= 0) go(index);
    }
  };
  const type = (text: string): void => {
    setQuery(text);
    setKeyed(true);
    setActive(options[first(options, shownFor(options, text))]?.value);
    if (listRef.current) listRef.current.scrollTop = 0;
  };
  // The pointer puts an option in hand; a finger only chooses, so the plate moves with the choice.
  const hover = (event: PointerEvent<HTMLDivElement>): void => {
    if (event.pointerType === 'touch') return;
    const value = closest(event.target, OPTION)?.dataset.value;
    const option = options.find((candidate) => candidate.value === value);
    if (option && !option.disabled && value !== active) {
      setKeyed(false);
      setActive(value);
    }
  };
  const choose = (event: MouseEvent<HTMLDivElement>): void => {
    const value = closest(event.target, OPTION)?.dataset.value;
    pick(
      options.find((option) => option.value === value),
      false,
    );
  };

  // The popup's own springs, and the plate.
  useLayoutEffect(() => {
    const popup = popupRef.current;
    if (!popup) return;
    const made = presenter(
      popup,
      () => anchor.current,
      () => closing.current(true),
    );
    motion.current = made;
    return () => {
      made.destroy();
      motion.current = null;
    };
  }, [anchor, closing]);
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const made = glide(list, { items: OPTION, hover: false });
    plate.current = made;
    return () => {
      made.destroy();
      plate.current = null;
    };
  }, []);
  // Opening shows the popup on the option in hand and puts focus in the search, or on the trigger; a sheet leaves the
  // search to a tap, so a phone's keyboard does not come up over the list.
  const opening = useLatest({ activeId, search, sheet });
  useLayoutEffect(() => {
    const popup = popupRef.current;
    const list = listRef.current;
    if (!popup || !list) return;
    if (!open) {
      void motion.current?.hide();
      return;
    }
    motion.current?.show();
    const { activeId: id, search: searching, sheet: asSheet } = opening.current;
    const option = id ? list.querySelector<HTMLElement>(`#${CSS.escape(id)}`) : null;
    if (option) {
      centre(option, list);
      plate.current?.moveTo(option, { instant: true });
    }
    if (searching && !asSheet) searchRef.current?.focus({ preventScroll: true });
    else trigger.current?.focus({ preventScroll: true });
  }, [open, opening, trigger]);
  // The plate follows the option in hand.
  useLayoutEffect(() => {
    const list = listRef.current;
    const option = activeId && list ? list.querySelector<HTMLElement>(`#${CSS.escape(activeId)}`) : null;
    if (!option || !list) return;
    plate.current?.moveTo(option);
    if (scroll.current) reveal(option, list);
    scroll.current = false;
  }, [activeId]);
  // A press anywhere else, focus leaving the select (Tab past its last part), or the window losing focus closes it.
  useEffect(() => {
    const host = root.current;
    if (!open || !host) return;
    const controller = new AbortController();
    const inside = (target: EventTarget | null): boolean => target instanceof Node && host.contains(target);
    document.addEventListener(
      'pointerdown',
      (event) => {
        if (!inside(event.target)) closing.current();
      },
      { capture: true, signal: controller.signal },
    );
    host.addEventListener(
      'focusout',
      (event) => {
        if (event.relatedTarget instanceof Node && !inside(event.relatedTarget)) closing.current();
      },
      { signal: controller.signal },
    );
    window.addEventListener('blur', () => closing.current(), { signal: controller.signal });
    return () => controller.abort();
  }, [open, root, closing]);

  // The rows: options, and groups under a heading. Shown rows are numbered for their entrance.
  let row = 0;
  let index = 0;
  const length = query.trim().length;
  const optionRow = (option: SelectOption): ReactElement => {
    const i = index++;
    const visible = shown[i] ?? true;
    const match = visible ? matchAt(option.label, query) : -1;
    return (
      <div
        key={option.value}
        id={idOf(i)}
        className="cz-select-option"
        role="option"
        tabIndex={-1}
        aria-selected={isChosen(option.value)}
        aria-disabled={option.disabled ? true : undefined}
        data-value={option.value}
        data-active={keyed && open && visible && i === activeIndex ? '' : undefined}
        hidden={!visible}
        style={visible ? place(row++) : undefined}
      >
        {match < 0 ? (
          option.label
        ) : (
          <>
            {option.label.slice(0, match)}
            <mark>{option.label.slice(match, match + length)}</mark>
            {option.label.slice(match + length)}
          </>
        )}
      </div>
    );
  };
  const rows = items.map((item, g) => {
    if (!isGroup(item)) return optionRow(item);
    const heading = `${base}-group-${g}`;
    const from = index;
    const visible = item.options.some((_, k) => shown[from + k]);
    return (
      // biome-ignore lint/a11y/useSemanticElements: a group of options in a listbox, not a set of form fields
      <div key={`group-${g}`} className="cz-select-group" role="group" aria-labelledby={heading} hidden={!visible}>
        <div className="cz-select-heading" role="presentation" id={heading} style={visible ? place(row++) : undefined}>
          {item.label}
        </div>
        {item.options.map(optionRow)}
      </div>
    );
  });

  const popup = (
    // biome-ignore lint/a11y/noStaticElementInteractions: a press in the popup only keeps focus where it is
    <div
      ref={popupRef}
      className="cz-select-popup"
      popover="manual"
      data-sheet={sheet ? '' : undefined}
      // Closed or on its way out, nothing in it takes focus.
      inert={!open}
      onMouseDown={(event) => {
        if (!closest(event.target, 'input')) event.preventDefault();
      }}
      // Escape closes it from anything in it, such as a multi select's actions, which Tab reaches.
      onKeyDown={(event) => {
        if (event.key !== 'Escape' || event.defaultPrevented || !open) return;
        event.preventDefault();
        close(true);
      }}
    >
      {search ? (
        <div className="cz-select-search">
          <input
            ref={searchRef}
            type="text"
            role="combobox"
            aria-autocomplete="list"
            aria-expanded="true"
            aria-controls={listId}
            aria-activedescendant={inSearch ? activeId : undefined}
            aria-label={config.searchLabel}
            placeholder={config.searchLabel}
            autoComplete="off"
            spellCheck={false}
            value={query}
            onChange={(event) => type(event.currentTarget.value)}
            onKeyDown={keys}
            onFocus={() => setInSearch(true)}
            onBlur={() => setInSearch(false)}
          />
        </div>
      ) : null}
      {/* biome-ignore lint/a11y/useKeyWithClickEvents: the keys stay on the trigger or the search, which point at the option in hand */}
      <div
        ref={listRef}
        className="cz-select-list"
        id={listId}
        role="listbox"
        tabIndex={-1}
        aria-multiselectable={multiple ? true : undefined}
        {...config.listName}
        onPointerMove={hover}
        onClick={choose}
      >
        {rows}
      </div>
      {/* The words for no match fill a status line, so a screen reader hears them. */}
      {search ? (
        <div className="cz-select-empty" role="status">
          {shown.some(Boolean) ? '' : config.emptyLabel}
        </div>
      ) : null}
      {config.footer?.({ options, shown })}
    </div>
  );

  return {
    open,
    show,
    close,
    options,
    shown,
    popup,
    listId,
    activeId: inSearch ? undefined : activeId,
    handlers: {
      onKeyDown: keys,
      onClick: () => (open ? close(true) : show()),
      // While open, a press on the trigger leaves focus where it is, so the click that follows closes the list.
      onMouseDown: (event) => {
        if (open) event.preventDefault();
      },
    },
  };
}

/**
 * The ids of the labels that name a trigger (`<label for>`, as a field gives it), for its aria-labelledby. A click on
 * one of them focuses the trigger without opening the list, as it does on a native select.
 */
export function useTriggerLabels(triggerRef: RefObject<HTMLButtonElement | null>, id: string): string {
  const [ids, setIds] = useState('');
  useLayoutEffect(() => {
    const element = triggerRef.current;
    if (!element || !id) return;
    setIds(labelIds(element).join(' '));
    return focusFromLabels(element);
  }, [triggerRef, id]);
  return ids;
}

/**
 * The trigger's name, label first and then its words, and the list's name. A page's own aria-labelledby or aria-label
 * wins over the labels that point at the trigger.
 */
export function triggerNames(
  labels: string,
  own: { readonly labelledBy?: string | undefined; readonly label?: string | undefined; readonly id: string },
  words: string,
): { readonly trigger: string; readonly list: ListboxOptions['listName'] } {
  if (own.labelledBy) return { trigger: `${own.labelledBy} ${words}`, list: { 'aria-labelledby': own.labelledBy } };
  if (labels) return { trigger: `${labels} ${words}`, list: { 'aria-labelledby': labels } };
  if (own.label) return { trigger: `${own.id} ${words}`, list: { 'aria-label': own.label } };
  return { trigger: words, list: {} };
}

export interface SelectProps
  extends Omit<ComponentProps<'button'>, 'value' | 'defaultValue' | 'onChange' | 'children' | 'type'> {
  /** The options, in order, and groups of them under a heading: `{ label, options }`. */
  readonly options: readonly SelectItem[];
  /** The chosen option's value, when the parent keeps it. */
  readonly value?: string;
  /**
   * The option chosen at first, when the select keeps its own choice, and after a form reset. Default: none when
   * there is a placeholder, otherwise the first option that is enabled.
   */
  readonly defaultValue?: string;
  readonly onValueChange?: (value: string) => void;
  /** What the select says while nothing is chosen. */
  readonly placeholder?: string;
  /** The value goes with a form under this name, in a hidden input. */
  readonly name?: string;
  /** The form will not send without a choice. Default: false. */
  readonly required?: boolean;
  /** A search field above the options that filters them as you type. Default: false. */
  readonly search?: boolean;
  /** The search field's name and placeholder, in the page's language, such as Search. Needed with `search`. */
  readonly searchLabel?: string;
  /** What the list says when nothing matches the search, such as No matches. Needed with `search`. */
  readonly emptyLabel?: string;
}

/**
 * Picks one option from a list. The list grows out of the select and its rows settle in turn; one plate glides over
 * the option in hand, the chosen one's check draws in and the select's words change on a spring. On a narrow touch
 * screen the list comes up as a sheet from the bottom, which a drag or a flick throws away. className and style go to
 * the `.cz-select` around it; every other prop goes to the trigger, so a label, a field and ARIA reach it.
 */
export function Select({
  options,
  value,
  defaultValue,
  onValueChange,
  placeholder,
  name,
  required = false,
  disabled = false,
  search = false,
  searchLabel,
  emptyLabel,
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
}: SelectProps): ReactElement {
  const flat = flatten(options);
  const head = flat[first(flat)]?.value ?? '';
  const initial = defaultValue ?? (placeholder === undefined ? head : '');
  // A choice the select makes itself, not the person: the starting option once options come. It is not a change.
  const quiet = useRef(false);
  const [current, setCurrent] = useControllable(value, initial, (next) => {
    if (!quiet.current) onValueChange?.(next);
  });
  const own = useRef<HTMLButtonElement>(null);
  const merged = useMergedRef(own, ref);
  const root = useRef<HTMLDivElement>(null);
  const base = useId();
  const triggerId = id ?? `${base}-trigger`;
  const wordsId = `${base}-value`;
  const labels = useTriggerLabels(own, triggerId);
  const names = triggerNames(labels, { labelledBy, label: ariaLabel, id: triggerId }, wordsId);
  const chosen = flat.find((option) => option.value === current);
  const words = chosen?.label ?? placeholder ?? '';

  const listbox = useListbox({
    items: options,
    multiple: false,
    isChosen: (candidate) => candidate === current,
    onPick: (option) => {
      listbox.close(true);
      setCurrent(option.value);
    },
    search,
    searchLabel,
    emptyLabel,
    disabled,
    root,
    anchor: own,
    trigger: own,
    listName: names.list,
  });

  // The words change on a spring, from the ones shown before.
  const wordsRef = useRef<HTMLSpanElement>(null);
  const wrote = useRef(words);
  useLayoutEffect(() => {
    const element = wordsRef.current;
    if (!element || wrote.current === words) return;
    swapLabel(element, wrote.current);
    wrote.current = words;
  }, [words]);
  // A form reset puts back the option chosen at first, when the select keeps its own choice.
  useFormReset(own, () => {
    if (value === undefined) setCurrent(initial);
  });
  // One that keeps its own choice, with no placeholder and nothing chosen, takes the first enabled option once options
  // come after it mounted, as it would have on a first render that had them. Before the paint, so it never shows blank.
  const starts = value === undefined && defaultValue === undefined && placeholder === undefined && current === '';
  useLayoutEffect(() => {
    if (!starts || head === '') return;
    quiet.current = true;
    setCurrent(head);
    quiet.current = false;
  }, [starts, head, setCurrent]);

  return (
    <div ref={root} className={cx('cz-select', className)} style={style}>
      <button
        type="button"
        {...props}
        ref={merged}
        id={triggerId}
        form={form}
        className="cz-select-trigger"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={listbox.open}
        aria-controls={listbox.listId}
        aria-activedescendant={listbox.activeId}
        disabled={disabled}
        aria-labelledby={names.trigger}
        aria-label={ariaLabel}
        aria-required={required ? true : undefined}
        onKeyDown={(event) => {
          onKeyDown?.(event);
          listbox.handlers.onKeyDown(event);
        }}
        onClick={(event) => {
          onClick?.(event);
          if (!event.defaultPrevented) listbox.handlers.onClick();
        }}
        onMouseDown={(event) => {
          onMouseDown?.(event);
          listbox.handlers.onMouseDown(event);
        }}
      >
        <span ref={wordsRef} className="cz-select-value" id={wordsId} data-placeholder={chosen ? undefined : ''}>
          {words}
        </span>
      </button>
      {name ? <input type="hidden" name={name} value={current} form={form} disabled={disabled} /> : null}
      {listbox.popup}
      {required ? (
        <input
          className="cz-select-proxy"
          tabIndex={-1}
          aria-hidden="true"
          required
          value={current}
          form={form}
          disabled={disabled}
          onChange={noop}
          onFocus={() => own.current?.focus()}
        />
      ) : null}
    </div>
  );
}
