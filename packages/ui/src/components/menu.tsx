'use client';

import {
  type ComponentProps,
  type KeyboardEvent,
  type MouseEvent,
  type ReactElement,
  type ReactNode,
  type ToggleEvent,
  useEffect,
  useRef,
} from 'react';
import { closest, type SelectDetail, selectDetail } from '../lib/dom.ts';
import { byKeyboard } from '../lib/motion/env.ts';
import { type Glide, glide } from '../lib/motion/glide.ts';
import { cx, useMergedRef } from '../lib/react.ts';
import { PopoverContent, type PopoverContentProps, usePopover } from './popover.tsx';

type Tone = 'primary' | 'neutral' | 'danger' | 'success' | 'warning' | 'info';

/** A row of a menu, given as data. */
export interface MenuOption {
  /** What the row says. */
  readonly label: string;
  /** What onSelect reports as the value. Default: the label. */
  readonly value?: string;
  /** An icon before the label, such as an svg with aria-hidden. */
  readonly icon?: ReactNode;
  /** A key hint at the end of the row, such as ⌘R. */
  readonly shortcut?: string;
  /** A toned row, such as a danger one, takes its tone's colour. */
  readonly tone?: Tone;
  readonly disabled?: boolean;
}

export interface MenuItemProps extends Omit<ComponentProps<'button'>, 'value'> {
  /** What onSelect reports as the value. Default: the label. */
  readonly value?: string;
  /** An icon before the label, such as an svg with aria-hidden. */
  readonly icon?: ReactNode;
  /** A key hint at the end of the row, such as ⌘R. */
  readonly shortcut?: string;
  /** A toned row, such as a danger one, takes its tone's colour. */
  readonly tone?: Tone;
}

/** One row of a menu: an icon, the label and a key hint. */
export function MenuItem({ value, icon, shortcut, tone, className, children, ...props }: MenuItemProps): ReactElement {
  return (
    <button
      type="button"
      {...props}
      role="menuitem"
      className={cx('cz-menu-item', className)}
      data-tone={tone}
      data-value={value}
    >
      {icon}
      {children}
      {shortcut ? <span className="cz-menu-hint">{shortcut}</span> : null}
    </button>
  );
}

/** A small gap between groups of rows. */
export function MenuGap({ className, ...props }: ComponentProps<'div'>): ReactElement {
  return <div {...props} className={cx('cz-menu-gap', className)} role="none" />;
}

/** The rows for `items`; a gap is keyed by its place, a row by its value or label. */
function rowsFor(items: readonly (MenuOption | 'gap')[]): ReactNode[] {
  const rows: ReactNode[] = [];
  for (const item of items) {
    if (item === 'gap') {
      rows.push(<MenuGap key={`gap-${rows.length}`} />);
      continue;
    }
    const { label, ...rest } = item;
    rows.push(
      <MenuItem key={item.value ?? label} {...rest}>
        {label}
      </MenuItem>,
    );
  }
  return rows;
}

/** The rows the keys move between: every enabled one, in order. */
const rowsOf = (menu: HTMLElement): HTMLElement[] =>
  [...menu.querySelectorAll<HTMLElement>('[role="menuitem"]')].filter((item) => !item.matches(':disabled'));

export interface MenuProps extends Omit<PopoverContentProps, 'container' | 'onSelect'> {
  /** The rows, with 'gap' between groups. MenuItem children come after them. */
  readonly items?: readonly (MenuOption | 'gap')[];
  /** Called with the chosen row: its element, its value (or label) and its label, as cz:select carries them. */
  readonly onSelect?: ((detail: SelectDetail) => void) | undefined;
}

/**
 * A menu: a popover of rows, with one plate under the pointer and the arrow keys, Home and End. Opening moves focus
 * into it: onto the first row from the keyboard, onto the menu itself otherwise, so the arrow keys work at once. Tab
 * closes it; choosing a row closes it and calls onSelect. It goes inside a Popover, after its PopoverTrigger.
 */
export function Menu({
  items,
  onSelect,
  className,
  onToggle,
  onKeyDown,
  onClick,
  ref,
  children,
  ...props
}: MenuProps): ReactElement {
  const popover = usePopover();
  const own = useRef<HTMLDivElement>(null);
  const merged = useMergedRef(own, ref);
  const plate = useRef<Glide | null>(null);

  useEffect(() => {
    const menu = own.current;
    if (!menu) return;
    const glider = glide(menu, { items: '[role="menuitem"]' });
    plate.current = glider;
    return () => {
      glider.destroy();
      plate.current = null;
    };
  }, []);

  const toggle = (event: ToggleEvent<HTMLDivElement>): void => {
    onToggle?.(event);
    const menu = event.currentTarget;
    if (event.newState !== 'open') plate.current?.hide();
    else if (byKeyboard()) rowsOf(menu)[0]?.focus();
    else menu.focus({ preventScroll: true });
  };

  const keys = (event: KeyboardEvent<HTMLDivElement>): void => {
    onKeyDown?.(event);
    if (event.defaultPrevented) return;
    const list = rowsOf(event.currentTarget);
    const index = list.indexOf(document.activeElement as HTMLElement);
    const next =
      event.key === 'ArrowDown'
        ? list[(index + 1) % list.length]
        : event.key === 'ArrowUp'
          ? list[index < 0 ? list.length - 1 : (index - 1 + list.length) % list.length]
          : event.key === 'Home'
            ? list[0]
            : event.key === 'End'
              ? list.at(-1)
              : undefined;
    if (next) {
      event.preventDefault();
      next.focus();
    } else if (event.key === 'Tab') popover.setOpen(false);
  };

  const choose = (event: MouseEvent<HTMLDivElement>): void => {
    onClick?.(event);
    const item = closest(event.target, '[role="menuitem"]');
    if (event.defaultPrevented || !item) return;
    popover.setOpen(false);
    onSelect?.(selectDetail(item));
  };

  return (
    <PopoverContent
      tabIndex={-1}
      {...props}
      ref={merged}
      role="menu"
      className={cx('cz-menu', className)}
      onToggle={toggle}
      onKeyDown={keys}
      onClick={choose}
    >
      {items ? rowsFor(items) : null}
      {children}
    </PopoverContent>
  );
}
