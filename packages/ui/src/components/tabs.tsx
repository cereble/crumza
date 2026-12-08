import {
  type ComponentProps,
  createContext,
  type KeyboardEvent,
  use,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
} from 'react';
import { rtl } from '../lib/dom.ts';
import { animate } from '../lib/motion/animate.ts';
import { byKeyboard } from '../lib/motion/env.ts';
import { type Glide, glide } from '../lib/motion/glide.ts';
import { SPRING, springEasing } from '../lib/motion/spring.ts';
import { cx, useControllable, useMergedRef } from '../lib/react.ts';

interface TabsState {
  readonly value: string;
  readonly select: (value: string) => void;
  readonly activation: 'automatic' | 'manual';
  readonly idOf: (value: string, part: 'tab' | 'panel') => string;
  /** The tab chosen before the current one, so the new panel knows which side to come in from. */
  readonly previous: { current: string | undefined };
}

const TabsContext = createContext<TabsState | null>(null);

function useTabs(part: string): TabsState {
  const state = use(TabsContext);
  if (!state) throw new Error(`<${part}> goes inside <Tabs>.`);
  return state;
}

export interface TabsProps extends Omit<ComponentProps<'div'>, 'defaultValue' | 'onChange'> {
  /** The chosen tab's value, when the parent keeps it. */
  readonly value?: string;
  /** The tab chosen at first, when the tabs keep their own choice. */
  readonly defaultValue?: string;
  readonly onValueChange?: (value: string) => void;
  /** Automatic chooses a tab as the arrow keys reach it; manual waits for Enter or Space. Default: automatic. */
  readonly activation?: 'automatic' | 'manual';
}

/**
 * Tabs move between sections of one page. One plate rests on the chosen tab, follows the pointer and comes back; the
 * panel slides in from the side the choice moved to. Arrow keys, Home and End move at once.
 */
export function Tabs({
  value,
  defaultValue = '',
  onValueChange,
  activation = 'automatic',
  children,
  ...props
}: TabsProps) {
  const [current, select] = useControllable(value, defaultValue, onValueChange);
  const base = useId();
  const previous = useRef<string | undefined>(undefined);
  const state = useMemo<TabsState>(
    () => ({
      value: current,
      select,
      activation,
      // Values become part of ids, so anything an id cannot hold is swapped out.
      idOf: (tab, part) => `${base}-${part}-${tab.replace(/[^\w-]/g, '_')}`,
      previous,
    }),
    [current, select, activation, base],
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

  const keys = (event: KeyboardEvent<HTMLDivElement>): void => {
    onKeyDown?.(event);
    const list = own.current;
    if (event.defaultPrevented || !list) return;
    const all = [...list.querySelectorAll<HTMLButtonElement>('[role="tab"]:not(:disabled)')];
    const index = all.indexOf(document.activeElement as HTMLButtonElement);
    if (index < 0) return;
    const forward = rtl(list) ? 'ArrowLeft' : 'ArrowRight';
    const back = rtl(list) ? 'ArrowRight' : 'ArrowLeft';
    const next =
      event.key === forward
        ? all[(index + 1) % all.length]
        : event.key === back
          ? all[(index - 1 + all.length) % all.length]
          : event.key === 'Home'
            ? all[0]
            : event.key === 'End'
              ? all.at(-1)
              : undefined;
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
        if (!event.defaultPrevented) tabs.select(value);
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
    const from = tabs.previous.current;
    if (!shown || !panel) return;
    tabs.previous.current = value;
    if (from === undefined || from === value || byKeyboard()) return;
    // Compare places in the tab row, read from the document, so the panel enters from the side the choice moved to.
    const list = document.getElementById(tabs.idOf(value, 'tab'))?.closest('[role="tablist"]');
    const values = [...(list?.querySelectorAll<HTMLElement>('[role="tab"]') ?? [])].map((tab) => tab.dataset.value);
    const step = values.indexOf(value) > values.indexOf(from) ? 16 : -16;
    void animate(
      panel,
      { opacity: [0, 1], translate: [`${step * (rtl(panel) ? -1 : 1)}px 0`, '0 0'] },
      springEasing(SPRING.smooth),
    );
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
