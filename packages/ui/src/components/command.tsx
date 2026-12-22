'use client';

import {
  type ChangeEvent,
  type ComponentProps,
  type KeyboardEvent,
  type ReactNode,
  type SyntheticEvent,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { announce } from '../lib/announce.ts';
import { reveal } from '../lib/dom.ts';
import { composing, isShortcut } from '../lib/keys.ts';
import { animate } from '../lib/motion/animate.ts';
import { closeTo, openFrom } from '../lib/motion/dialog.ts';
import { pointerMoved } from '../lib/motion/env.ts';
import { type Glide, glide } from '../lib/motion/glide.ts';
import { SPRING, springEasing } from '../lib/motion/spring.ts';
import { opened } from '../lib/overlays.ts';
import { cx, ownEvent, useControllable, useLatest, useMergedRef } from '../lib/react.ts';
import { rove } from '../lib/roving.ts';
import { holdsWords, searchWords } from './command-core.ts';
import { useModal } from './dialog.tsx';

export interface CommandItem {
  /** What the choice stands for. Default: the label. */
  readonly value?: string;
  /** The text shown, and searched. */
  readonly label: string;
  /** More words that find it, such as "billing payments". */
  readonly keywords?: string;
  /** An icon or avatar before the label; mark it aria-hidden. */
  readonly icon?: ReactNode;
  /** A key hint at the end of the row, such as "G I". */
  readonly hint?: ReactNode;
}

export interface CommandGroup {
  /** The heading over the group's items. */
  readonly heading: string;
  readonly items: readonly CommandItem[];
}

/** The words the palette shows and reads out, in the page's language. */
export interface CommandLabels {
  /** Names the palette for screen readers, unless it has an aria-label or aria-labelledby of its own. */
  readonly title?: string;
  /** Names the search field, such as "Search". */
  readonly search: string;
  /** The hint in the empty search field, such as "Search pages, people and actions". */
  readonly placeholder?: string;
  /** Names the list of results, such as "Results". */
  readonly results: string;
  /** Shown and read out when nothing matches, such as "Nothing matches. Try another word." */
  readonly empty: string;
  /** The Escape key's cap beside the field and in the foot, such as "Esc". Left out, no cap shows. */
  readonly escape?: string;
  /** The foot's words after the keys: "to move", "to open", "to close". Leave all three out for no foot. */
  readonly move?: string;
  readonly open?: string;
  readonly close?: string;
}

export interface CommandProps extends Omit<ComponentProps<'dialog'>, 'open' | 'onSelect' | 'children'> {
  /** Groups of items with text and keywords, in the order they show. */
  readonly items: readonly CommandGroup[];
  /** Every word the palette shows or reads out: the field's name and hint, the list's name, the empty text, keys. */
  readonly labels: CommandLabels;
  /** The key that opens it with ⌘ or Ctrl, matched by its letter and by its place on the keyboard. Default: k. */
  readonly shortcut?: string;
  /** Called with the chosen item. */
  readonly onSelect?: (item: CommandItem) => void;
  /** Whether it is open, when the parent keeps the state. */
  readonly open?: boolean;
  /** Whether it starts open, when it keeps its own state. Default: false. */
  readonly defaultOpen?: boolean;
  /** Called when it opens or closes. */
  readonly onOpenChange?: (open: boolean) => void;
}

/**
 * A command palette. ⌘K or Ctrl+K opens it from anywhere; it grows out of what opened it. Typing filters the items by
 * their text and keywords, the box resizes on a spring, and one plate follows the pointer and the arrow keys. Enter
 * or a click chooses.
 */
export function Command({
  items,
  labels,
  shortcut = 'k',
  onSelect,
  open,
  defaultOpen = false,
  onOpenChange,
  className,
  onClose,
  onCancel,
  onToggle,
  onBeforeToggle,
  ref,
  ...props
}: CommandProps) {
  const own = useRef<HTMLDialogElement>(null);
  const merged = useMergedRef(own, ref);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const plate = useRef<Glide | null>(null);
  const [shown, setShown] = useControllable(open, defaultOpen, onOpenChange);
  const [query, setQuery] = useState('');
  // The item the arrow keys or the pointer reached since the last search; until then the first match is active.
  const [picked, setPicked] = useState<string | null>(null);
  const base = useId();

  const words = searchWords(query);
  const groups = items.map((group, g) => ({
    group,
    heading: `${base}-heading-${g}`,
    entries: group.items.map((item, i) => ({
      item,
      id: `${base}-item-${g}-${i}`,
      hidden: !holdsWords(`${item.label} ${item.keywords ?? ''}`, words),
    })),
  }));
  const matches = groups.flatMap(({ entries }) => entries.filter((entry) => !entry.hidden));
  const active = matches.find((entry) => entry.id === picked) ?? matches[0] ?? null;

  // The words for no match are said in the page's status region, once each time the list runs out of matches: inside
  // the listbox a screen reader hears only options.
  const nothing = shown && active === null;
  const { empty } = labels;
  useEffect(() => {
    if (nothing) announce(empty);
  }, [nothing, empty]);

  const modal = useModal(own, {
    open: shown,
    setOpen: setShown,
    dismissable: true,
    show: (dialog, from) => {
      void openFrom(dialog, from).catch(() => {});
      opened(dialog);
      input.current?.focus();
    },
    hide: (dialog, value, to) => void closeTo(dialog, to, value),
  });
  const choose = (item: CommandItem): void => {
    onSelect?.(item);
    modal.close(item.value ?? item.label);
  };

  // The shortcut, from anywhere on the page. A palette that took the press first marks it, so two palettes never open
  // together.
  // The open state, not the element, says which way it goes: while the palette shrinks away the state is already
  // closed, so the shortcut asks for it again and the motion takes the close back.
  const key = useLatest({ letter: shortcut, shown });
  useEffect(() => {
    const press = (event: globalThis.KeyboardEvent): void => {
      const { letter, shown: showing } = key.current;
      if (event.defaultPrevented || !isShortcut(event, letter)) return;
      event.preventDefault();
      if (showing) modal.close();
      else modal.show(null);
    };
    document.addEventListener('keydown', press);
    return () => document.removeEventListener('keydown', press);
  }, [key, modal]);

  // One plate for the pointer and the arrow keys.
  useLayoutEffect(() => {
    const host = list.current;
    if (!host) return;
    const glider = glide(host, { items: '.cz-command-item:not([hidden])' });
    plate.current = glider;
    return () => {
      glider.destroy();
      plate.current = null;
    };
  }, []);
  // The plate goes to the active item while the palette shows; an arrow key also scrolls the item into view. A new
  // search measures again, since the item may have moved.
  const scroll = useRef(false);
  const activeId = active?.id;
  useLayoutEffect(() => {
    if (!shown) return;
    const item = activeId === undefined ? null : document.getElementById(activeId);
    if (item) {
      plate.current?.moveTo(item);
      if (scroll.current) reveal(item);
    } else {
      plate.current?.hide();
    }
    scroll.current = false;
  }, [shown, activeId, query]);

  // A search starts the list at the top and springs the box to its new height.
  const height = useRef<number | null>(null);
  const search = (event: ChangeEvent<HTMLInputElement>): void => {
    height.current = own.current?.offsetHeight ?? null;
    setQuery(event.target.value);
    setPicked(null);
  };
  useLayoutEffect(() => {
    const root = own.current;
    if (list.current) list.current.scrollTop = 0;
    const before = height.current;
    height.current = null;
    if (!root?.open || before === null) return;
    const after = root.offsetHeight;
    if (Math.abs(after - before) > 1) {
      void animate(root, { height: [`${before}px`, `${after}px`] }, springEasing(SPRING.snappy));
    }
  }, [query]);

  const keys = (event: KeyboardEvent<HTMLInputElement>): void => {
    // Enter while an input method composes text commits the text; it does not choose.
    if (composing(event.nativeEvent)) return;
    // Home and End stay with the text being typed.
    const arrow = event.key === 'ArrowDown' || event.key === 'ArrowUp';
    const next = arrow ? rove(event, matches, active, { orientation: 'vertical' }) : undefined;
    if (next) {
      event.preventDefault();
      scroll.current = next !== active;
      setPicked(next.id);
    } else if (event.key === 'Enter' && active) {
      event.preventDefault();
      choose(active.item);
    }
  };

  // Each opening starts afresh: no search, the list at the top with its first item active, the plate put away.
  const closed = (event: SyntheticEvent<HTMLDialogElement>): void => {
    // A dialog or a popover inside the palette closes on its own: that is never the palette's close.
    if (event.target !== event.currentTarget) return;
    onClose?.(event);
    setQuery('');
    setPicked(null);
    if (list.current) list.current.scrollTop = 0;
    plate.current?.hide();
  };

  return (
    <dialog
      {...props}
      ref={merged}
      className={cx('cz-command', className)}
      aria-label={props['aria-label'] ?? (props['aria-labelledby'] === undefined ? labels.title : undefined)}
      onClose={closed}
      // A dialog or a popover inside the palette cancels and toggles on its own: those are never the palette's events.
      onCancel={ownEvent(onCancel)}
      onToggle={ownEvent(onToggle)}
      onBeforeToggle={ownEvent(onBeforeToggle)}
    >
      <div className="cz-command-search">
        <svg className="cz-icon" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="11" cy="11" r="6.5" />
          <path d="M20 20l-4.2-4.2" />
        </svg>
        <input
          ref={input}
          type="text"
          placeholder={labels.placeholder}
          aria-label={labels.search}
          autoComplete="off"
          role="combobox"
          aria-controls={`${base}-list`}
          aria-expanded
          aria-activedescendant={activeId}
          value={query}
          onChange={search}
          onKeyDown={keys}
        />
        {labels.escape === undefined ? null : <kbd className="cz-kbd">{labels.escape}</kbd>}
      </div>
      <div ref={list} className="cz-command-list" id={`${base}-list`} role="listbox" aria-label={labels.results}>
        {groups.map(({ group, heading, entries }) => (
          // biome-ignore lint/a11y/useSemanticElements: a group of options inside a listbox, which a fieldset cannot be
          <div
            key={heading}
            className="cz-command-group"
            role="group"
            aria-labelledby={heading}
            hidden={entries.every((entry) => entry.hidden)}
          >
            <div className="cz-command-heading" id={heading}>
              {group.heading}
            </div>
            {entries.map(({ item, id, hidden }) => (
              // biome-ignore lint/a11y/useKeyWithClickEvents lint/a11y/useFocusableInteractive: focus stays in the search box, which moves through the options and chooses with the keys
              <div
                key={id}
                id={id}
                className="cz-command-item"
                role="option"
                aria-selected={id === activeId || undefined}
                data-value={item.value}
                data-keywords={item.keywords}
                hidden={hidden}
                onPointerMove={(event) => {
                  // A finger moving over the list is scrolling it, not reaching for this item.
                  if (event.pointerType !== 'touch' && id !== activeId && pointerMoved(event.nativeEvent))
                    setPicked(id);
                }}
                onClick={() => choose(item)}
              >
                {item.icon}
                {item.label}
                {item.hint === undefined ? null : <span className="cz-menu-hint">{item.hint}</span>}
              </div>
            ))}
          </div>
        ))}
        <div className="cz-command-empty" aria-hidden="true" hidden={active !== null}>
          {empty}
        </div>
      </div>
      {labels.move === undefined && labels.open === undefined && labels.close === undefined ? null : (
        <div className="cz-command-foot">
          {labels.move === undefined ? null : (
            <span>
              <kbd className="cz-kbd">↑</kbd>
              <kbd className="cz-kbd">↓</kbd>
              {labels.move}
            </span>
          )}
          {labels.open === undefined ? null : (
            <span>
              <kbd className="cz-kbd">↵</kbd>
              {labels.open}
            </span>
          )}
          {labels.close === undefined ? null : (
            <span>
              {labels.escape === undefined ? null : <kbd className="cz-kbd">{labels.escape}</kbd>}
              {labels.close}
            </span>
          )}
        </div>
      )}
    </dialog>
  );
}
