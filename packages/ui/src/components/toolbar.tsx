'use client';

import {
  type ComponentProps,
  createContext,
  type FocusEvent,
  type KeyboardEvent,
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
import { composing, rtl } from '../lib/dom.ts';
import { type Glide, glide } from '../lib/motion/glide.ts';
import { cx, useControllable, useLatest, useMergedRef } from '../lib/react.ts';
import { Button, type ButtonProps } from './button.tsx';
import { Menu, type MenuEntry, type MenuOption, MenuTrigger } from './menu.tsx';
import { Popover } from './popover.tsx';
import {
  controlsOf,
  nameOf,
  overflowStart,
  pop,
  type ToolbarChangeDetail,
  textEntry,
  toolbarKey,
} from './toolbar-core.ts';
import { useTooltips } from './tooltip.tsx';

export type { ToolbarChangeDetail } from './toolbar-core.ts';

/** The words a toolbar shows or reads out, in the page's language. */
export interface ToolbarLabels {
  /** The name of the More button, such as "More". */
  readonly more: string;
}

interface ToolbarState {
  readonly changed: (detail: ToolbarChangeDetail) => void;
}
const ToolbarContext = createContext<ToolbarState | null>(null);

interface GroupState {
  readonly single: boolean;
  readonly value: string;
  readonly setValue: (value: string) => void;
}
const GroupContext = createContext<GroupState | null>(null);

export interface ToolbarToggleProps extends Omit<ButtonProps, 'value' | 'onChange'> {
  /** Whether it is on, when the parent keeps it. In a one-choice group the group's value decides. */
  readonly pressed?: boolean;
  /** Whether it starts on, when the toggle keeps its own state. Default: false. */
  readonly defaultPressed?: boolean;
  /** Called with the new state when it is pressed. */
  readonly onPressedChange?: (pressed: boolean) => void;
  /** What the toolbar's onPressedChange reports, and the toggle's value in a one-choice group. Default: its name. */
  readonly value?: string;
}

/**
 * A toggle in a toolbar: a quiet button with `aria-pressed` that turns on and off when pressed, its icon popping as
 * it turns on. In a one-choice ToolbarGroup, exactly one stays on and pressing it again does nothing.
 */
export function ToolbarToggle({
  pressed,
  defaultPressed = false,
  onPressedChange,
  value,
  variant = 'ghost',
  onClick,
  ...props
}: ToolbarToggleProps): ReactElement {
  const toolbar = use(ToolbarContext);
  const group = use(GroupContext);
  const [own, setOwn] = useControllable(pressed, defaultPressed, onPressedChange);
  const single = group?.single === true;
  const on = single ? group.value === value : own;
  const press = (event: MouseEvent<HTMLButtonElement>): void => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    const button = event.currentTarget;
    if (single) {
      if (on || value === undefined) return;
      group.setValue(value);
    } else setOwn(!on);
    const next = single || !on;
    if (next) pop(button);
    toolbar?.changed({ item: button, pressed: next, value: value ?? nameOf(button) });
  };
  return <Button {...props} variant={variant} aria-pressed={on} data-value={value} onClick={press} />;
}

export interface ToolbarGroupProps extends Omit<ComponentProps<'div'>, 'defaultValue' | 'onChange'> {
  /** Exactly one toggle in it stays on, and the group's own plate slides to it. */
  readonly single?: boolean;
  /** The value of the toggle that is on, when the parent keeps it. */
  readonly value?: string;
  /** The value of the toggle on at first, when the group keeps its own state. */
  readonly defaultValue?: string;
  /** Called with the value of the toggle turned on. */
  readonly onValueChange?: (value: string) => void;
}

/** Controls that belong together. With `single`, its ToolbarToggle children are one choice. Name it with aria-label. */
export function ToolbarGroup({
  single = false,
  value,
  defaultValue,
  onValueChange,
  className,
  ref,
  children,
  ...props
}: ToolbarGroupProps): ReactElement {
  const own = useRef<HTMLDivElement>(null);
  const merged = useMergedRef(own, ref);
  // No toggle has the empty value, so none is on until one is chosen.
  const [current, setValue] = useControllable(value, defaultValue ?? '', onValueChange);
  const plate = useRef<Glide | null>(null);
  useEffect(() => {
    const host = own.current;
    if (!single || !host) return;
    const glider = glide(host, {
      items: '.cz-button',
      selected: () => host.querySelector('.cz-button[aria-pressed="true"]'),
      hover: true,
    });
    plate.current = glider;
    return () => {
      glider.destroy();
      plate.current = null;
    };
  }, [single]);
  useEffect(() => {
    plate.current?.select();
  }, [current]);
  const state = useMemo<GroupState>(() => ({ single, value: current, setValue }), [single, current, setValue]);
  return (
    // biome-ignore lint/a11y/useSemanticElements: a group of controls in a toolbar, not a set of form fields
    <div
      role="group"
      {...props}
      ref={merged}
      className={cx('cz-toolbar-group', className)}
      data-single={single ? '' : undefined}
    >
      <GroupContext value={state}>{children}</GroupContext>
    </div>
  );
}

/** An icon for a row of the More menu, drawn as the button's own. */
function iconOf(button: HTMLElement): ReactNode {
  const svg = button.querySelector('svg');
  if (!svg) return undefined;
  return (
    <svg
      className={svg.getAttribute('class') ?? undefined}
      viewBox={svg.getAttribute('viewBox') ?? undefined}
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: svg.innerHTML }}
    />
  );
}

/** The toolbar's items that can move into the More menu: its children but its plate, tip, spacer and More parts. */
const itemsOf = (root: HTMLElement): HTMLElement[] =>
  [...root.children].filter(
    (child): child is HTMLElement =>
      child instanceof HTMLElement &&
      !child.matches('.cz-glide, .cz-tip, .cz-popover, .cz-toolbar-more, .cz-toolbar-spacer'),
  );

interface Overflow {
  /** Says what the rows hold, so the same cut sets no state. */
  readonly key: string;
  readonly rows: readonly MenuEntry[];
  readonly shown: boolean;
}

/** The More menu's rows for the items that moved, each row standing for one of their buttons. */
function rowsFor(hidden: readonly HTMLElement[], mirrors: Map<string, HTMLElement>): MenuEntry[] {
  mirrors.clear();
  const rows: MenuEntry[] = [];
  const rowFor = (button: HTMLElement, single: boolean): MenuOption => {
    const value = String(mirrors.size);
    mirrors.set(value, button);
    const pressed = button.getAttribute('aria-pressed');
    return {
      label: nameOf(button),
      value,
      type: pressed === null ? undefined : single ? 'radio' : 'checkbox',
      checked: pressed === null ? undefined : pressed === 'true',
      disabled: button.matches(':disabled'),
      icon: pressed === null ? iconOf(button) : undefined,
    };
  };
  for (const item of hidden) {
    if (item.matches('.cz-toolbar-sep')) {
      if (rows.length > 0 && rows.at(-1) !== 'separator') rows.push('separator');
      continue;
    }
    const buttons = item.matches('.cz-button') ? [item] : [...item.querySelectorAll<HTMLElement>('.cz-button')];
    if (item.matches('.cz-toolbar-group[data-single]')) {
      rows.push({ items: buttons.map((button) => rowFor(button, true)) });
    } else rows.push(...buttons.map((button) => rowFor(button, false)));
  }
  if (rows.at(-1) === 'separator') rows.pop();
  return rows;
}

const keyOf = (rows: readonly MenuEntry[], shown: boolean): string =>
  JSON.stringify([shown, rows], (name, value) => (name === 'icon' ? undefined : value));

export interface ToolbarProps extends ComponentProps<'div'> {
  /** Called when a ToolbarToggle in it turns on or off, with what cz:change carries. */
  readonly onPressedChange?: (detail: ToolbarChangeDetail) => void;
  /** What no longer fits moves into a More menu at the end, and back as the row grows. */
  readonly overflow?: boolean;
  /** The words it shows or reads out: the More button's name, needed with overflow. */
  readonly labels?: ToolbarLabels;
}

/**
 * A toolbar (`role="toolbar"`): one Tab stop, with Right, Left, Home and End moving between its controls (a text
 * field keeps its own arrows). One plate glides to the button under the pointer or keyboard focus, and one tooltip
 * names each button that carries `data-tip`. ToolbarToggle turns on and off, ToolbarGroup with `single` makes one
 * choice, and with `overflow` what no longer fits moves into a More menu at the end.
 */
export function Toolbar({
  onPressedChange,
  overflow = false,
  labels,
  className,
  ref,
  onFocus,
  onKeyDown,
  children,
  ...props
}: ToolbarProps): ReactElement {
  const own = useRef<HTMLDivElement>(null);
  const merged = useMergedRef(own, ref);
  const last = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const host = own.current;
    if (!host) return;
    return glide(host, { items: '.cz-button' }).destroy;
  }, []);
  useTooltips(own);

  // One Tab stop: the control last used, or the first. Kept after every render, since children come and go.
  useLayoutEffect(() => {
    const host = own.current;
    if (!host) return;
    const list = controlsOf(host);
    const stop = last.current && list.includes(last.current) ? last.current : list[0];
    for (const control of list) control.tabIndex = control === stop ? 0 : -1;
  });
  const focus = (event: FocusEvent<HTMLDivElement>): void => {
    onFocus?.(event);
    const target = event.target instanceof HTMLElement ? event.target : null;
    const list = controlsOf(event.currentTarget);
    if (!target || !list.includes(target)) return;
    last.current = target;
    for (const control of list) control.tabIndex = control === target ? 0 : -1;
  };
  const keys = (event: KeyboardEvent<HTMLDivElement>): void => {
    onKeyDown?.(event);
    const target = event.target instanceof HTMLElement ? event.target : null;
    if (event.defaultPrevented || !target || composing(event.nativeEvent) || target.closest('.cz-popover')) return;
    const list = controlsOf(event.currentTarget);
    const to = toolbarKey(event.key, {
      index: list.indexOf(target),
      count: list.length,
      rtl: rtl(event.currentTarget),
      typing: textEntry(target),
    });
    const next = to === null ? undefined : list[to];
    if (!next) return;
    event.preventDefault();
    next.focus();
  };

  const latest = useLatest(onPressedChange);
  const state = useMemo<ToolbarState>(() => ({ changed: (detail) => latest.current?.(detail) }), [latest]);

  // The More menu: what no longer fits is marked data-overflowed, which hides it, and comes back as a row.
  const more = useRef<HTMLButtonElement>(null);
  const mirrors = useRef(new Map<string, HTMLElement>());
  const menuOpen = useRef(false);
  const [cut, setCut] = useState<Overflow>({ key: keyOf([], false), rows: [], shown: false });
  const apply = (rows: MenuEntry[], shown: boolean): void => {
    const key = keyOf(rows, shown);
    setCut((before) => (before.key === key ? before : { key, rows, shown }));
  };
  const layout = useLatest((): void => {
    const host = own.current;
    const button = more.current;
    if (!host || !button || menuOpen.current) return;
    const all = itemsOf(host);
    for (const item of all) item.removeAttribute('data-overflowed');
    button.hidden = true;
    // Measured by the items' own boxes: the wider targets a touch screen gives them reach past them and do not count,
    // and an item the page hides has no box to measure.
    let box = host.getBoundingClientRect();
    const endOf = (item: HTMLElement): number => {
      const rect = item.getBoundingClientRect();
      return rtl(host) ? box.right - rect.left : rect.right - box.left;
    };
    const placed = all.filter((item) => item.getClientRects().length > 0);
    if (placed.every((item) => endOf(item) <= box.width + 1)) {
      apply(rowsFor([], mirrors.current), false);
      return;
    }
    button.hidden = false;
    box = host.getBoundingClientRect();
    const start = overflowStart(
      placed.map(endOf),
      box.width - button.offsetWidth - 4,
      placed.map((item) => item.matches('.cz-toolbar-sep')),
    );
    const hidden = placed.slice(start);
    for (const item of hidden) item.setAttribute('data-overflowed', '');
    // A pixel or two over with nothing actually cut off needs no More button.
    button.hidden = hidden.length === 0;
    apply(rowsFor(hidden, mirrors.current), hidden.length > 0);
  });
  // Measured again when the row or any item changes size, when items come or go, and once the fonts have loaded.
  useEffect(() => {
    const host = own.current;
    if (!overflow || !host) return;
    const run = (): void => layout.current();
    const sizes = new ResizeObserver(run);
    const watch = (): void => {
      for (const item of itemsOf(host)) sizes.observe(item);
    };
    sizes.observe(host);
    watch();
    const children = new MutationObserver(() => {
      watch();
      run();
    });
    children.observe(host, { childList: true });
    void document.fonts?.ready.then(run);
    return () => {
      sizes.disconnect();
      children.disconnect();
      for (const item of itemsOf(host)) item.removeAttribute('data-overflowed');
    };
  }, [overflow, layout]);
  useEffect(() => {
    if (overflow && !labels?.more)
      console.warn("Crumza: a Toolbar with overflow needs labels.more, the More button's name.");
  }, [overflow, labels?.more]);
  const moreOpen = (open: boolean): void => {
    menuOpen.current = open;
    const host = own.current;
    // The rows show the toggles as they are now; once it closes the row is measured again.
    if (open && host)
      apply(
        rowsFor(
          itemsOf(host).filter((item) => item.hasAttribute('data-overflowed')),
          mirrors.current,
        ),
        true,
      );
    else layout.current();
  };

  return (
    <div
      role="toolbar"
      {...props}
      ref={merged}
      className={cx('cz-toolbar', className)}
      data-tips=""
      data-overflow={overflow ? '' : undefined}
      onFocus={focus}
      onKeyDown={keys}
    >
      <ToolbarContext value={state}>{children}</ToolbarContext>
      {overflow ? (
        <Popover onOpenChange={moreOpen}>
          <MenuTrigger
            ref={more}
            className="cz-toolbar-more"
            variant="ghost"
            icon
            aria-label={labels?.more}
            hidden={!cut.shown}
          >
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <circle cx="3.5" cy="8" r="1.25" fill="currentColor" />
              <circle cx="8" cy="8" r="1.25" fill="currentColor" />
              <circle cx="12.5" cy="8" r="1.25" fill="currentColor" />
            </svg>
          </MenuTrigger>
          <Menu items={cut.rows} onSelect={({ value }) => mirrors.current.get(value)?.click()} />
        </Popover>
      ) : null}
    </div>
  );
}
