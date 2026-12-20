'use client';

import {
  Children,
  type ComponentProps,
  createContext,
  isValidElement,
  type KeyboardEvent,
  type ReactNode,
  use,
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { rtl } from '../lib/dom.ts';
import { byKeyboard } from '../lib/motion/env.ts';
import { type Glide, glide } from '../lib/motion/glide.ts';
import { transitionPanel } from '../lib/motion/transitions.ts';
import { cx, useControllable, useMergedRef } from '../lib/react.ts';
import { rove } from '../lib/roving.ts';

interface TabsState {
  readonly value: string;
  readonly select: (value: string) => void;
  /** Chooses a tab for want of any choice: the parent is asked only when it keeps the value, never told otherwise. */
  readonly fallBack: (value: string) => void;
  readonly activation: 'automatic' | 'manual';
  readonly idOf: (value: string, part: 'tab' | 'panel') => string;
  /** The tab chosen before the current one, so the new panel knows which side to come in from. */
  readonly previous: string | undefined;
}

/** The tabs a person can choose: not disabled, natively or with aria-disabled. */
const ENABLED = '[role="tab"]:not(:disabled, [aria-disabled="true"])';

const TabsContext = createContext<TabsState | null>(null);

function useTabs(part: string): TabsState {
  const state = use(TabsContext);
  if (!state) throw new Error(`<${part}> goes inside <Tabs>.`);
  return state;
}

export interface TabsProps extends Omit<ComponentProps<'div'>, 'defaultValue' | 'onChange'> {
  /** The chosen tab's value, when the parent keeps it. */
  readonly value?: string;
  /** The tab chosen at first, when the tabs keep their own choice. Default: the first tab that can be chosen. */
  readonly defaultValue?: string;
  readonly onValueChange?: (value: string) => void;
  /** Automatic chooses a tab as the arrow keys reach it; manual waits for Enter or Space. Default: automatic. */
  readonly activation?: 'automatic' | 'manual';
}

interface TabLike {
  readonly value?: unknown;
  readonly disabled?: unknown;
  readonly 'aria-disabled'?: unknown;
  readonly children?: ReactNode;
}

/** The value of the first Tab among `children` that can be chosen, in the order they are written, at any depth. */
function firstTab(children: ReactNode): string | undefined {
  for (const child of Children.toArray(children)) {
    if (!isValidElement<TabLike>(child)) continue;
    const { value, disabled, 'aria-disabled': off, children: inside } = child.props;
    if (child.type === Tab) {
      if (typeof value === 'string' && !disabled && off !== true && off !== 'true') return value;
      continue;
    }
    const found = firstTab(inside);
    if (found !== undefined) return found;
  }
  return undefined;
}

/**
 * Tabs move between sections of one page. One plate rests on the chosen tab, follows the pointer and comes back; the
 * panel slides in from the side the choice moved to. Arrow keys, Home and End move at once.
 */
export function Tabs({ value, defaultValue, onValueChange, activation = 'automatic', children, ...props }: TabsProps) {
  // With no choice given, the first tab that can be chosen, found among the children as they are written, so the
  // server and the first render already show its panel.
  const [initial] = useState(() => defaultValue ?? (value === undefined ? firstTab(children) : undefined) ?? '');
  // A tab chosen for want of any choice is no change anyone made: while the tabs keep their own choice, the parent
  // does not hear of it.
  const quiet = useRef(false);
  const [current, select] = useControllable(value, initial, (next: string) => {
    if (!quiet.current) onValueChange?.(next);
  });
  const controlled = value !== undefined;
  const fallBack = useCallback(
    (next: string) => {
      quiet.current = !controlled;
      try {
        select(next);
      } finally {
        quiet.current = false;
      }
    },
    [select, controlled],
  );
  const base = useId();
  // The choice before this one, kept from the last render as React suggests for state that follows a value.
  const [seen, setSeen] = useState(current);
  const [previous, setPrevious] = useState<string | undefined>(undefined);
  if (seen !== current) {
    setSeen(current);
    setPrevious(seen);
  }
  const state = useMemo<TabsState>(
    () => ({
      value: current,
      select,
      fallBack,
      activation,
      // Values become part of ids, so anything an id cannot hold is swapped out.
      idOf: (tab, part) => `${base}-${part}-${tab.replace(/[^\w-]/g, '_')}`,
      previous,
    }),
    [current, select, fallBack, activation, base, previous],
  );
  return (
    <TabsContext value={state}>
      <div {...props}>{children}</div>
    </TabsContext>
  );
}

/** The row of tabs. Give it an aria-label that names what the tabs switch between. */
export function TabsList({ className, ref, onKeyDown, children, ...props }: ComponentProps<'div'>) {
  const tabs = useTabs('TabsList');
  const own = useRef<HTMLDivElement>(null);
  const merged = useMergedRef(own, ref);
  const plate = useRef<Glide | null>(null);

  useEffect(() => {
    const list = own.current;
    if (!list) return;
    const glider = glide(list, {
      items: '[role="tab"]',
      selected: () => list.querySelector('[aria-selected="true"]'),
      hover: true,
    });
    plate.current = glider;
    return () => {
      glider.destroy();
      plate.current = null;
    };
  }, []);
  // The plate follows the choice once React has marked the chosen tab.
  useLayoutEffect(() => {
    plate.current?.select();
  }, [tabs.value]);
  // With no choice that matches a tab that can be chosen, such as tabs written inside a component of their own, the
  // first such tab is chosen, so the row is never left without a Tab stop and every panel hidden.
  const { value: chosen, fallBack } = tabs;
  useLayoutEffect(() => {
    const list = own.current;
    if (!list || list.querySelector(`${ENABLED}[aria-selected="true"]`)) return;
    const first = list.querySelector<HTMLElement>(ENABLED)?.dataset.value;
    if (first !== undefined && first !== chosen) fallBack(first);
  }, [chosen, fallBack]);

  const keys = (event: KeyboardEvent<HTMLDivElement>): void => {
    onKeyDown?.(event);
    const list = own.current;
    if (event.defaultPrevented || !list) return;
    const all = [...list.querySelectorAll<HTMLButtonElement>(ENABLED)];
    const active = document.activeElement as HTMLButtonElement;
    if (!list.contains(active)) return;
    const next = rove(event, all, all.includes(active) ? active : null, { rtl: rtl(list) });
    if (!next) return;
    event.preventDefault();
    next.focus();
    if (tabs.activation === 'automatic' && next.dataset.value !== undefined) tabs.select(next.dataset.value);
  };

  return (
    <div {...props} ref={merged} role="tablist" className={cx('cz-tabs-list', className)} onKeyDown={keys}>
      {children}
    </div>
  );
}

export interface TabProps extends ComponentProps<'button'> {
  /** What this tab stands for; its panel has the same value. */
  readonly value: string;
}

export function Tab({ value, className, onClick, ...props }: TabProps) {
  const tabs = useTabs('Tab');
  const chosen = tabs.value === value;
  return (
    <button
      type="button"
      {...props}
      role="tab"
      id={tabs.idOf(value, 'tab')}
      className={cx('cz-tab', className)}
      data-value={value}
      aria-selected={chosen}
      aria-controls={tabs.idOf(value, 'panel')}
      tabIndex={chosen ? 0 : -1}
      onClick={(event) => {
        onClick?.(event);
        // A tab marked aria-disabled stays focusable, so it can be found, but is never chosen.
        if (event.defaultPrevented || event.currentTarget.getAttribute('aria-disabled') === 'true') return;
        tabs.select(value);
      }}
    />
  );
}

export interface TabsPanelProps extends ComponentProps<'div'> {
  readonly value: string;
}

/** A tab's panel. It slides in from the side the choice moved to; a keyboard change lands at once. */
export function TabsPanel({ value, className, ref, ...props }: TabsPanelProps) {
  const tabs = useTabs('TabsPanel');
  const own = useRef<HTMLDivElement>(null);
  const merged = useMergedRef(own, ref);
  const shown = tabs.value === value;

  useLayoutEffect(() => {
    const panel = own.current;
    const from = tabs.previous;
    if (!shown || !panel) return;
    if (from === undefined || from === value || byKeyboard()) return;
    // Compare places in the tab row, read from the document, so the panel enters from the side the choice moved to.
    const list = document.getElementById(tabs.idOf(value, 'tab'))?.closest('[role="tablist"]');
    const values = [...(list?.querySelectorAll<HTMLElement>('[role="tab"]') ?? [])].map((tab) => tab.dataset.value);
    void transitionPanel(panel, values.indexOf(value) - values.indexOf(from));
  }, [shown, value, tabs]);

  return (
    <div
      {...props}
      ref={merged}
      role="tabpanel"
      id={tabs.idOf(value, 'panel')}
      aria-labelledby={tabs.idOf(value, 'tab')}
      className={cx('cz-tabs-panel', className)}
      hidden={!shown}
    />
  );
}
