'use client';

import {
  type ComponentProps,
  createContext,
  type MouseEvent,
  type ReactElement,
  type ReactNode,
  use,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { selectDetail } from '../lib/dom.ts';
import { cx, useControllable, useLatest, useMergedRef } from '../lib/react.ts';
import { type MenuHooks, type MenuSelectDetail, wireMenu } from './menu-core.ts';
import {
  PopoverContent,
  type PopoverContentProps,
  PopoverTrigger,
  type PopoverTriggerProps,
  usePopover,
} from './popover.tsx';

export type { MenuSelectDetail } from './menu-core.ts';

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
  readonly disabled?: boolean | undefined;
  /** A check row, or one choice among the radio rows beside it. Default: a plain row. */
  readonly type?: 'checkbox' | 'radio' | undefined;
  /** Whether a check or radio row is on. onSelect reports the new state; pass it back to change the row. */
  readonly checked?: boolean | undefined;
  /** Choosing this check or radio row leaves the menu open. */
  readonly keepOpen?: boolean | undefined;
  /** The rows of a submenu that this row opens beside it. */
  readonly submenu?: readonly MenuEntry[];
}

/** Rows that belong together, such as the radio rows of one choice: a `role="group"`, under a heading if it has one. */
export interface MenuGroupOption {
  /** The heading drawn above the rows, which also names the group. */
  readonly group?: string | undefined;
  readonly items: readonly MenuEntry[];
  /** Choosing a check or radio row in it leaves the menu open. */
  readonly keepOpen?: boolean | undefined;
}

/** One entry of a menu's items: a row, a group, a small gap or a separator line. */
export type MenuEntry = MenuOption | MenuGroupOption | 'gap' | 'separator';

/** What the menus of one chain share: the top Menu closes the chain and hears every choice. */
const MenuContext = createContext<MenuHooks | null>(null);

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

interface RowProps extends MenuItemProps {
  readonly kind: 'menuitem' | 'menuitemcheckbox' | 'menuitemradio';
  readonly on?: boolean | undefined;
  readonly keepOpen?: boolean | undefined;
}

/** The button every kind of row draws, with the row's role and, for a check or radio row, its state. */
function Row({ kind, on, keepOpen, value, icon, shortcut, tone, className, children, ...props }: RowProps) {
  return (
    // biome-ignore lint/a11y/useAriaPropsSupportedByRole: only check and radio rows carry aria-checked, as their state
    <button
      type="button"
      {...props}
      role={kind}
      aria-checked={kind === 'menuitem' ? undefined : (on ?? false)}
      className={cx('cz-menu-item', className)}
      data-tone={tone}
      data-value={value}
      data-keep-open={keepOpen ? '' : undefined}
    >
      {icon}
      {children}
      {shortcut ? <span className="cz-menu-hint">{shortcut}</span> : null}
    </button>
  );
}

/** One row of a menu: an icon, the label and a key hint. */
export function MenuItem(props: MenuItemProps): ReactElement {
  return <Row {...props} kind="menuitem" />;
}

export interface MenuCheckboxItemProps extends Omit<MenuItemProps, 'onChange'> {
  /** Whether it is ticked, when the parent keeps it. */
  readonly checked?: boolean;
  /** Whether it starts ticked, when the row keeps its own state. Default: false. */
  readonly defaultChecked?: boolean;
  /** Called with the new state when it is chosen. */
  readonly onCheckedChange?: (checked: boolean) => void;
  /** Choosing it leaves the menu open. */
  readonly keepOpen?: boolean;
}

/** A check row (`menuitemcheckbox`): choosing it ticks it or clears it. */
export function MenuCheckboxItem({
  checked,
  defaultChecked = false,
  onCheckedChange,
  onClick,
  ...props
}: MenuCheckboxItemProps): ReactElement {
  const [on, setOn] = useControllable(checked, defaultChecked, onCheckedChange);
  return (
    <Row
      {...props}
      kind="menuitemcheckbox"
      on={on}
      onClick={(event: MouseEvent<HTMLButtonElement>) => {
        onClick?.(event);
        if (!event.defaultPrevented) setOn(!on);
      }}
    />
  );
}

interface GroupState {
  readonly value: string;
  readonly setValue: (value: string) => void;
}
const GroupContext = createContext<GroupState | null>(null);

export interface MenuGroupProps extends Omit<ComponentProps<'div'>, 'defaultValue' | 'onChange'> {
  /** The heading drawn above the rows, which also names the group. */
  readonly label?: string | undefined;
  /** The radio row that is on, when the parent keeps it. */
  readonly value?: string;
  /** The radio row on at first, when the group keeps its own state. */
  readonly defaultValue?: string;
  /** Called with the value of the radio row chosen. */
  readonly onValueChange?: (value: string) => void;
  /** Choosing a check or radio row in it leaves the menu open. */
  readonly keepOpen?: boolean | undefined;
}

/** Rows that belong together under a heading; its MenuRadioItem rows are one choice. */
export function MenuGroup({
  label,
  value,
  defaultValue,
  onValueChange,
  keepOpen,
  children,
  ...props
}: MenuGroupProps): ReactElement {
  // No radio row has the empty value, so none is on until one is chosen.
  const [current, setValue] = useControllable(value, defaultValue ?? '', onValueChange);
  const state = useMemo<GroupState>(() => ({ value: current, setValue }), [current, setValue]);
  return (
    // biome-ignore lint/a11y/useSemanticElements: a group of rows in a menu, which a fieldset cannot be
    <div role="group" aria-label={label} data-keep-open={keepOpen ? '' : undefined} {...props}>
      {label ? <MenuLabel>{label}</MenuLabel> : null}
      <GroupContext value={state}>{children}</GroupContext>
    </div>
  );
}

export interface MenuRadioItemProps extends MenuItemProps {
  /** What the group holds when this row is on, and what onSelect reports. */
  readonly value: string;
}

/** A radio row (`menuitemradio`) of a MenuGroup: choosing it turns it on and the others of its group off. */
export function MenuRadioItem({ value, onClick, ...props }: MenuRadioItemProps): ReactElement {
  const group = use(GroupContext);
  if (!group) throw new Error('MenuRadioItem goes inside a MenuGroup.');
  return (
    <Row
      {...props}
      value={value}
      kind="menuitemradio"
      on={group.value === value}
      onClick={(event: MouseEvent<HTMLButtonElement>) => {
        onClick?.(event);
        if (!event.defaultPrevented) group.setValue(value);
      }}
    />
  );
}

/** A heading above a group of rows. The keys and typing to jump skip it. */
export function MenuLabel({ className, ...props }: ComponentProps<'div'>): ReactElement {
  return <div {...props} className={cx('cz-menu-label', className)} role="presentation" />;
}

/** A line between groups of rows. */
export function MenuSeparator({ className, ...props }: ComponentProps<'hr'>): ReactElement {
  return <hr {...props} className={cx('cz-menu-sep', className)} />;
}

/** A small gap between groups of rows. */
export function MenuGap({ className, ...props }: ComponentProps<'div'>): ReactElement {
  return <div {...props} className={cx('cz-menu-gap', className)} role="none" />;
}

/** Gives a menu's children their place, so they settle one after another as it opens. */
function useSettle(menu: { readonly current: HTMLElement | null }): void {
  useLayoutEffect(() => {
    const parts = [...(menu.current?.children ?? [])].filter((part) => !part.classList.contains('cz-glide'));
    parts.forEach((part, i) => {
      if (part instanceof HTMLElement) part.style.setProperty('--cz-index', String(i));
    });
  });
}

export interface MenuSubProps extends Omit<ComponentProps<'div'>, 'children'> {
  /** What the row that opens it says. */
  readonly label: ReactNode;
  /** An icon before the label, such as an svg with aria-hidden. */
  readonly icon?: ReactNode;
  readonly disabled?: boolean | undefined;
  /** The submenu's rows. */
  readonly children?: ReactNode;
}

/**
 * A row that opens a submenu beside it: on hover after a short pause, by a click, or by Enter, Space or the arrow
 * toward the end of the text. The arrow back or Escape closes it. Name the submenu with `aria-label` when the label
 * is not plain text.
 */
export function MenuSub({
  label,
  icon,
  disabled,
  className,
  onBeforeToggle,
  onToggle,
  children,
  ...props
}: MenuSubProps): ReactElement {
  const chain = use(MenuContext);
  if (!chain) throw new Error('MenuSub goes inside a Menu.');
  const menu = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const element = menu.current;
    if (!element) return;
    return wireMenu(element, chain);
  }, [chain]);
  useSettle(menu);
  return (
    <div className={cx('cz-menu-sub', className)} role="none">
      <button
        type="button"
        className="cz-menu-item"
        role="menuitem"
        aria-haspopup="menu"
        aria-expanded={open}
        disabled={disabled}
      >
        {icon}
        {label}
      </button>
      <div
        aria-label={typeof label === 'string' ? label : undefined}
        {...props}
        ref={menu}
        className="cz-popover cz-menu"
        popover="auto"
        role="menu"
        tabIndex={-1}
        // React passes a toggle on to the handlers of the menus around it, which would take the submenu closing for
        // the whole menu closing; it stops here. A popover or a details element inside the submenu toggles on its own:
        // those toggles are never the submenu's.
        onBeforeToggle={(event) => {
          if (event.target !== event.currentTarget) return;
          onBeforeToggle?.(event);
          event.stopPropagation();
        }}
        onToggle={(event) => {
          if (event.target !== event.currentTarget) return;
          onToggle?.(event);
          event.stopPropagation();
          setOpen(event.newState === 'open');
        }}
      >
        {children}
      </div>
    </div>
  );
}

/** The rows for `items`; a gap or a line is keyed by its place, a row by its value or label. */
function rowsFor(items: readonly MenuEntry[]): ReactNode[] {
  return items.map((item, i) => {
    if (item === 'gap') return <MenuGap key={`gap-${i}`} />;
    if (item === 'separator') return <MenuSeparator key={`sep-${i}`} />;
    if ('items' in item) {
      return (
        <MenuGroup key={`group-${item.group ?? i}`} label={item.group} keepOpen={item.keepOpen}>
          {rowsFor(item.items)}
        </MenuGroup>
      );
    }
    const { label, submenu, type, checked, ...rest } = item;
    const key = item.value ?? label;
    if (submenu) {
      return (
        <MenuSub key={key} label={label} icon={rest.icon} disabled={rest.disabled}>
          {rowsFor(submenu)}
        </MenuSub>
      );
    }
    const kind = type === 'checkbox' ? 'menuitemcheckbox' : type === 'radio' ? 'menuitemradio' : 'menuitem';
    return (
      <Row key={key} {...rest} kind={kind} on={checked}>
        {label}
      </Row>
    );
  });
}

export interface MenuProps extends Omit<PopoverContentProps, 'container' | 'onSelect'> {
  /** The rows, with 'gap' or 'separator' between groups, groups and submenus. Child rows come after them. */
  readonly items?: readonly MenuEntry[];
  /**
   * Called with the chosen row: its element, its value (or label), its label, and for a check or radio row its new
   * state, as cz:select carries them.
   */
  readonly onSelect?: ((detail: MenuSelectDetail) => void) | undefined;
  /** Choosing any check or radio row leaves the menu open. */
  readonly keepOpen?: boolean;
}

/**
 * A menu: a popover of rows, with one plate under the pointer and the keys of the plain HTML menu: the arrows, Home,
 * End, typing a row's first letters, and the arrows sideways for submenus. Opening moves focus into it: onto the first
 * row from the keyboard, onto the menu itself otherwise. Tab closes it; choosing a row closes it (a check or radio row
 * with keepOpen leaves it open) and calls onSelect. It goes inside a Popover, after its trigger.
 */
export function Menu({ items, onSelect, keepOpen, className, ref, children, ...props }: MenuProps): ReactElement {
  const { setOpen } = usePopover();
  const own = useRef<HTMLDivElement>(null);
  const merged = useMergedRef(own, ref);
  const latest = useLatest({ onSelect, setOpen });
  const chain = useMemo<MenuHooks>(
    () => ({
      close: () => latest.current.setOpen(false),
      choose: (row, checked) =>
        latest.current.onSelect?.(checked === undefined ? selectDetail(row) : { ...selectDetail(row), checked }),
    }),
    [latest],
  );
  useEffect(() => {
    const menu = own.current;
    if (!menu) return;
    return wireMenu(menu, chain);
  }, [chain]);
  return (
    <MenuContext value={chain}>
      <PopoverContent
        tabIndex={-1}
        {...props}
        ref={merged}
        role="menu"
        className={cx('cz-menu', className)}
        data-keep-open={keepOpen ? '' : undefined}
      >
        {items ? rowsFor(items) : null}
        {children}
      </PopoverContent>
    </MenuContext>
  );
}

/** The button that opens a menu: a PopoverTrigger that says it opens a menu, with aria-haspopup. */
export function MenuTrigger(props: PopoverTriggerProps): ReactElement {
  return <PopoverTrigger aria-haspopup="menu" {...props} />;
}
