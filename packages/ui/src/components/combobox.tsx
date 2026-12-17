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
import { anchor, composing, placeBelow, reveal } from '../lib/dom.ts';
import { type Glide, glide } from '../lib/motion/glide.ts';
import { cx, useControllable, useFormReset, useLatest, useMergedRef } from '../lib/react.ts';

/** An option as data: what it stands for and the words it shows. */
export interface ComboboxItem {
  readonly value: string;
  readonly label: string;
}

/** Where the typed text matches a label: the index the match starts at, or -1 when it does not match. */
export type ComboboxFilter = (label: string, query: string) => number;

/** The default filter: a case-insensitive match anywhere in the label. */
export const contains: ComboboxFilter = (label, query) => label.toLowerCase().indexOf(query.toLowerCase());

interface ComboboxState {
  /** The typed text, trimmed: what the options are matched against. */
  readonly query: string;
  readonly filter: ComboboxFilter;
  /** The chosen option's value. */
  readonly value: string;
  /** The option in hand: the one the arrow keys or the pointer are on, while the list is open. */
  readonly active: string | undefined;
  /** True when no option matches the typed text. */
  readonly empty: boolean;
  readonly idOf: (value: string) => string;
  readonly choose: (item: ComboboxItem) => void;
  readonly activate: (value: string) => void;
}

const ComboboxContext = createContext<ComboboxState | null>(null);

function useCombobox(part: string): ComboboxState {
  const state = use(ComboboxContext);
  if (!state) throw new Error(`<${part}> goes inside <Combobox>.`);
  return state;
}

/** The options given as ComboboxOption children, fragments included, as value and label pairs. */
function itemsIn(children: ReactNode): ComboboxItem[] {
  const found: ComboboxItem[] = [];
  Children.forEach(children, (child) => {
    if (!isValidElement(child)) return;
    if (child.type === Fragment) found.push(...itemsIn((child.props as { readonly children?: ReactNode }).children));
    else if (child.type === ComboboxOption) {
      const { value, children: label } = child.props as ComboboxOptionProps;
      found.push({ value, label });
    }
  });
  return found;
}

export interface ComboboxProps
  extends Omit<ComponentProps<'input'>, 'value' | 'defaultValue' | 'onChange' | 'children'> {
  /** The options, as value and label pairs. ComboboxOption children work too, and come after these. */
  readonly options?: readonly ComboboxItem[];
  /** The chosen option's value, when the parent keeps it. */
  readonly value?: string;
  /** The option chosen at first, when the combobox keeps its own choice. */
  readonly defaultValue?: string;
  readonly onValueChange?: (value: string) => void;
  /** Which options match the typed text, and where the match is inked. Default: contains. */
  readonly filter?: ComboboxFilter;
  /** ComboboxOption elements, directly or in fragments, and a ComboboxEmpty that shows when nothing matches. */
  readonly children?: ReactNode;
}

/**
 * A combobox picks from a long list by typing. The list grows out of the field and filters as you type, inking the
 * part that matches; one plate follows the arrow keys and the pointer, and Enter or a click chooses. Every other prop
 * goes to the field. Name it with aria-label or aria-labelledby, which the list takes too.
 */
export function Combobox({
  options,
  value,
  defaultValue = '',
  onValueChange,
  filter = contains,
  children,
  className,
  disabled,
  ref,
  onKeyDown,
  onBlur,
  ...props
}: ComboboxProps) {
  const [current, select] = useControllable(value, defaultValue, onValueChange);
  const items = [...(options ?? []), ...itemsIn(children)];
  const labelFor = (chosen: string): string => items.find((item) => item.value === chosen)?.label ?? '';
  const [text, setText] = useState(() => labelFor(current));
  // The field shows the chosen option's label whenever the choice changes, from inside or from the parent.
  const [shownFor, setShownFor] = useState(current);
  if (shownFor !== current) {
    setShownFor(current);
    setText(labelFor(current));
  }
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | undefined>(undefined);

  const base = useId();
  const listId = `${base}-list`;
  // Values become part of ids, so anything an id cannot hold is swapped out.
  const idOf = (option: string): string => `${base}-option-${option.replace(/[^\w-]/g, '_')}`;
  const own = useRef<HTMLInputElement>(null);
  const merged = useMergedRef(own, ref);
  const list = useRef<HTMLDivElement>(null);
  const plate = useRef<Glide | null>(null);

  const matching = (typed: string): ComboboxItem[] => {
    const query = typed.trim();
    return query === '' ? items : items.filter((item) => filter(item.label, query) >= 0);
  };
  const query = text.trim();
  const shown = matching(text);
  // Only an open list has an option in hand; a closed one points at nothing.
  const activeItem = open ? shown.find((item) => item.value === active) : undefined;
  const activeId = activeItem && idOf(activeItem.value);

  const close = (): void => {
    setOpen(false);
    setActive(undefined);
  };
  // Opening the list, or typing into it, puts the first match in hand.
  const openWith = (typed: string): void => {
    setOpen(true);
    setActive(matching(typed)[0]?.value);
  };
  const choose = (item: ComboboxItem): void => {
    setText(item.label);
    close();
    select(item.value);
  };
  const move = (by: 1 | -1): void => {
    if (shown.length === 0) return;
    const index = activeItem ? shown.indexOf(activeItem) : -1;
    const next = shown[index < 0 ? (by > 0 ? 0 : shown.length - 1) : (index + by + shown.length) % shown.length];
    if (!next) return;
    setActive(next.value);
    const option = list.current?.querySelector(`#${CSS.escape(idOf(next.value))}`);
    if (option) reveal(option);
  };
  const keys = (event: KeyboardEvent<HTMLInputElement>): void => {
    onKeyDown?.(event);
    // An Enter that commits text from an input method (Japanese, Chinese, Korean and others) must not also choose.
    if (event.defaultPrevented || composing(event.nativeEvent)) return;
    switch (event.key) {
      case 'ArrowDown':
      case 'ArrowUp':
        event.preventDefault();
        if (open) move(event.key === 'ArrowDown' ? 1 : -1);
        else openWith(text);
        break;
      case 'Enter':
        if (activeItem) {
          event.preventDefault();
          choose(activeItem);
        }
        break;
      case 'Escape':
        if (open) {
          event.preventDefault();
          close();
        } else if (text) setText('');
        break;
      case 'Tab':
        close();
        break;
    }
  };

  useLayoutEffect(() => {
    const input = own.current;
    const popup = list.current;
    if (!input || !popup) return;
    anchor(input, popup);
    return () => {
      input.style.removeProperty('anchor-name');
      popup.style.removeProperty('position-anchor');
    };
  }, []);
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
  // The open state shows and hides the list, at least as wide as the field and under it.
  useLayoutEffect(() => {
    const input = own.current;
    const popup = list.current;
    if (!input || !popup) return;
    const showing = popup.matches(':popover-open');
    if (open && !showing) {
      popup.style.setProperty('min-width', `${input.offsetWidth}px`);
      popup.showPopover();
      placeBelow(input, popup);
    } else if (!open && showing) popup.hidePopover();
  }, [open]);
  // The plate goes to the option in hand once the list shows the current matches; with none in hand, it hides.
  useLayoutEffect(() => {
    const option = activeId === undefined ? null : list.current?.querySelector(`#${CSS.escape(activeId)}`);
    if (option) plate.current?.moveTo(option);
    else plate.current?.hide();
  }, [activeId, query]);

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
    filter,
    value: current,
    active: activeItem?.value,
    empty: shown.length === 0,
    idOf,
    choose,
    activate: setActive,
  };
  return (
    <>
      <div className="cz-combobox" data-open={open ? '' : undefined}>
        <input
          {...props}
          ref={merged}
          className={cx('cz-input', className)}
          disabled={disabled}
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={open}
          aria-controls={listId}
          aria-activedescendant={activeId}
          autoComplete="off"
          value={text}
          onChange={(event) => {
            setText(event.target.value);
            openWith(event.target.value);
          }}
          onKeyDown={keys}
          onBlur={(event) => {
            onBlur?.(event);
            close();
          }}
        />
        <button
          className="cz-combobox-toggle"
          type="button"
          tabIndex={-1}
          aria-label="Show options"
          disabled={disabled}
          // The toggle keeps focus in the field.
          onPointerDown={(event) => event.preventDefault()}
          onClick={() => {
            if (open) {
              close();
              return;
            }
            own.current?.focus();
            openWith(text);
          }}
        >
          <svg className="cz-icon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </button>
      </div>
      <div
        ref={list}
        className="cz-popover cz-listbox"
        id={listId}
        role="listbox"
        popover="manual"
        aria-label={props['aria-label']}
        aria-labelledby={props['aria-labelledby']}
        // A press on the list keeps focus in the field, so the list stays open for the click that chooses.
        onPointerDown={(event) => event.preventDefault()}
        // Anything else that hides the list closes the combobox too; a late event for a list open again is ignored.
        onToggle={(event) => {
          if (!event.currentTarget.matches(':popover-open')) close();
        }}
      >
        <ComboboxContext value={state}>
          {options?.map((item) => (
            <ComboboxOption key={item.value} value={item.value}>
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
}

/** One option in a combobox's list. The part that matches the typed text is inked. */
export function ComboboxOption({
  value,
  children: label,
  className,
  onClick,
  onPointerMove,
  ...props
}: ComboboxOptionProps) {
  const combobox = useCombobox('ComboboxOption');
  const { query } = combobox;
  const at = query === '' ? -1 : combobox.filter(label, query);
  const end = at + query.length;
  return (
    // biome-ignore lint/a11y/useKeyWithClickEvents: the keys stay on the field, which points at the option in hand
    <div
      {...props}
      id={combobox.idOf(value)}
      className={cx('cz-option', className)}
      role="option"
      tabIndex={-1}
      aria-selected={combobox.value === value}
      data-value={value}
      hidden={query !== '' && at < 0}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) combobox.choose({ value, label });
      }}
      onPointerMove={(event) => {
        onPointerMove?.(event);
        // A finger moving over the list is scrolling it, not reaching for this option.
        if (event.pointerType !== 'touch' && combobox.active !== value) combobox.activate(value);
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

/** What the list says when nothing matches the typed text. */
export function ComboboxEmpty({ className, ...props }: ComponentProps<'div'>) {
  const combobox = useCombobox('ComboboxEmpty');
  return <div {...props} className={cx('cz-option-empty', className)} hidden={!combobox.empty} />;
}
