'use client';

import {
  type ComponentProps,
  createContext,
  type ElementType,
  type MouseEventHandler,
  type ReactNode,
  use,
  useEffect,
  useInsertionEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { byKeyboard, calm } from '../lib/motion/env.ts';
import { type Glide, glide } from '../lib/motion/glide.ts';
import { type Tooltips, tooltips } from '../lib/motion/tooltips.ts';
import { cx, useControllable, useMergedRef } from '../lib/react.ts';

/** The side nav's two lasting states: open, or folded to a rail of icons. */
export type SidenavState = 'open' | 'rail';

/** Tablet widths, where the side nav starts as a rail until someone chooses otherwise. */
const TABLET = '(min-width: 720px) and (max-width: 1023.98px)';

const CURRENT = '.cz-nav-item[aria-current]:not([aria-current="false"])';

// Tooltips name the items only while the rail shows icons alone.
const RAIL_ITEMS = '.cz-app[data-cz-sidenav="rail"]:not([data-cz-peek]) > .cz-sidenav :is(.cz-nav-item, .cz-switcher)';

const parse = (value: string | null): SidenavState | null => (value === 'open' || value === 'rail' ? value : null);

const recall = (key: string): SidenavState | null => {
  try {
    return parse(localStorage.getItem(key));
  } catch {
    return null;
  }
};

const remember = (key: string, value: SidenavState): void => {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Private windows and blocked storage: the choice simply is not remembered.
  }
};

const hasIcon = (item: Element): boolean => item.querySelector(':scope > svg, :scope > .cz-avatar') !== null;

const nameOf = (item: HTMLElement): string =>
  item.dataset.tip || item.querySelector('.cz-nav-label')?.textContent?.trim() || item.getAttribute('aria-label') || '';

// A menu opened from the side nav keeps it peeking while the menu is open.
const menuOpen = (sidenav: HTMLElement): boolean =>
  [...sidenav.querySelectorAll('[popovertarget]')].some(
    (button) => document.getElementById(button.getAttribute('popovertarget') ?? '')?.matches(':popover-open') ?? false,
  );

/** What the peek reads. It changes with every pointer move and focus, so it lives outside renders. */
interface Live {
  /** The pointer has rested on the side nav past the delay. */
  hovered: boolean;
  /** Focus that shows (keys, a screen reader) is in the side nav. */
  keyed: boolean;
  /** Folded with the pointer on it: the rail stays folded until the pointer leaves. */
  quietPointer: boolean;
  /** Folded with keyboard focus in it: the rail stays folded until focus leaves. */
  quietFocus: boolean;
  /** Peeking as last asked for, ahead of the render that shows it. */
  peeking: boolean;
  /** The side nav and its tooltips, while they are mounted. */
  sidenav: HTMLElement | null;
  tips: Tooltips | null;
}

interface ShellState {
  readonly state: SidenavState;
  readonly collapseLabel: string | undefined;
  readonly expandLabel: string | undefined;
  /** The peek's live state, read and written from handlers and effects, never during a render. */
  readonly live: () => Live;
  /** True while the side nav is folded to the rail, peeking or not. */
  readonly folded: () => boolean;
  /** How long the pointer rests on the rail before it peeks, in milliseconds. */
  readonly delay: () => number;
  /** Peeks the rail open or folds it again, by what the pointer, focus and menus do now. Keys land at once. */
  readonly peek: (keys: boolean) => void;
  /** What a collapse button does: folds the side nav to the rail or opens it, and remembers the choice. */
  readonly toggle: () => void;
}

const ShellContext = createContext<ShellState | null>(null);

function useShell(part: string): ShellState {
  const shell = use(ShellContext);
  if (!shell) throw new Error(`<${part}> goes inside <AppShell>.`);
  return shell;
}

export interface AppShellProps extends ComponentProps<'div'> {
  /** Open, or folded to a rail of icons, when the parent keeps it. */
  readonly sidenav?: SidenavState;
  /** The side nav on wide screens until someone chooses; tablets start in the rail. Default: open. */
  readonly defaultSidenav?: SidenavState;
  /** Called when the side nav opens or folds: by its collapse button, the remembered choice or the screen's width. */
  readonly onSidenavChange?: (state: SidenavState) => void;
  /** Where the choice is remembered in localStorage. Default: cz-sidenav. */
  readonly storageKey?: string;
  /** The collapse button's words while the side nav is open. */
  readonly collapseLabel?: string;
  /** The collapse button's words while the side nav is a rail. */
  readonly expandLabel?: string;
  /** How long the pointer rests on the rail before it peeks, in milliseconds. Default: 100. */
  readonly peekDelay?: number;
  /** Fills its own box, --cz-app-h tall, instead of the window. Default: false. */
  readonly contained?: boolean;
}

/**
 * The frame of an app: a side nav, a top bar and the main area. The collapse button folds the side nav to a rail of
 * icons and the choice is remembered; tablets start in the rail until someone chooses. Resting on the rail, or Tabbing
 * into it, peeks it open over the main area, which stays where it is; in the rail each item names itself in a
 * tooltip. On a phone the side nav gives way to a tab bar.
 */
export function AppShell({
  sidenav,
  defaultSidenav = 'open',
  onSidenavChange,
  storageKey = 'cz-sidenav',
  collapseLabel,
  expandLabel,
  peekDelay = 100,
  contained = false,
  className,
  ref,
  children,
  ...props
}: AppShellProps) {
  const own = useRef<HTMLDivElement>(null);
  const merged = useMergedRef(own, ref);
  const [state, change] = useControllable(sidenav, defaultSidenav, onSidenavChange);
  const [peeking, setPeeking] = useState(false);
  // Counts changes that land at once; transitions stay off until two frames after the last one.
  const [instant, setInstant] = useState(0);
  const live = useRef<Live>({
    hovered: false,
    keyed: false,
    quietPointer: false,
    quietFocus: false,
    peeking: false,
    sidenav: null,
    tips: null,
  });
  // An open side nav has nothing to peek: kept from the last render as React suggests for state that follows a value.
  const [seen, setSeen] = useState(state);
  if (seen !== state) {
    setSeen(state);
    if (state === 'open') setPeeking(false);
  }
  // The props in force, for handlers made once. A ref of its own, so the actions below are memoized on nothing.
  const latest = useRef({ state, change, storageKey, fallback: defaultSidenav, peekDelay });
  useInsertionEffect(() => {
    latest.current = { state, change, storageKey, fallback: defaultSidenav, peekDelay };
  });

  const actions = useMemo(() => {
    const folded = (): boolean => latest.current.state === 'rail';
    const set = (next: SidenavState, smooth: boolean): void => {
      if (next === latest.current.state) return;
      // Keys, a change nobody made (the remembered choice, the screen) and reduced motion land at once.
      if (!smooth || byKeyboard() || calm(own.current)) setInstant((run) => run + 1);
      latest.current.change(next);
    };
    const peek = (keys: boolean): void => {
      const now = live.current;
      const { sidenav: element } = now;
      const want =
        folded() &&
        ((now.hovered && !now.quietPointer) ||
          (now.keyed && !now.quietFocus) ||
          (element !== null && menuOpen(element)));
      if (want === now.peeking) return;
      now.peeking = want;
      if (keys) setInstant((run) => run + 1);
      setPeeking(want);
      now.tips?.hide();
    };
    const toggle = (): void => {
      const next: SidenavState = folded() ? 'open' : 'rail';
      if (next === 'rail') {
        live.current.quietPointer = live.current.sidenav?.matches(':hover') ?? false;
        live.current.quietFocus = live.current.keyed;
      }
      remember(latest.current.storageKey, next);
      set(next, true);
    };
    return { folded, set, peek, toggle, delay: () => latest.current.peekDelay };
  }, []);

  // The remembered choice, or the rail on a tablet, lands before the first paint. Until someone chooses, the side nav
  // follows the screen between tablet and wider widths.
  useLayoutEffect(() => {
    const tablet = matchMedia(TABLET);
    const screen = (): SidenavState => (tablet.matches ? 'rail' : latest.current.fallback);
    actions.set(recall(latest.current.storageKey) ?? screen(), false);
    const follow = (): void => {
      if (recall(latest.current.storageKey) === null) actions.set(screen(), false);
    };
    tablet.addEventListener('change', follow);
    return () => tablet.removeEventListener('change', follow);
  }, [actions, latest]);
  // Whatever opened, folded or peeked the side nav: an open one has nothing to peek, and no tooltip is left behind.
  useLayoutEffect(() => {
    if (state === 'open') live.current.peeking = false;
    live.current.tips?.hide();
  }, [state, peeking]);
  // The change has landed with transitions off; motion comes back two frames later.
  useLayoutEffect(() => {
    if (instant === 0) return;
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => setInstant(0));
    });
    return () => cancelAnimationFrame(frame);
  }, [instant]);

  const shell = useMemo<ShellState>(
    () => ({ state, collapseLabel, expandLabel, live: () => live.current, ...actions }),
    [state, collapseLabel, expandLabel, actions],
  );

  return (
    <ShellContext value={shell}>
      <div
        {...props}
        ref={merged}
        className={cx('cz-app', className)}
        data-contained={contained ? '' : undefined}
        data-cz-sidenav={state}
        data-cz-peek={peeking && state === 'rail' ? '' : undefined}
        data-cz-instant={instant > 0 ? '' : undefined}
      >
        {children}
      </div>
    </ShellContext>
  );
}

/**
 * The side nav: open, a rail of icons, or a rail peeking open over the main area. The pointer resting on it, or focus
 * from the keyboard, peeks it; leaving folds it again, and Escape folds it where it is. In the rail each item names
 * itself in a tooltip on its end side.
 */
export function Sidenav({ className, ref, ...props }: ComponentProps<'div'>) {
  const { live: liveOf, peek, delay } = useShell('Sidenav');
  const own = useRef<HTMLDivElement>(null);
  const merged = useMergedRef(own, ref);

  useEffect(() => {
    const element = own.current;
    if (!element) return;
    const live = liveOf();
    live.sidenav = element;
    let wait = 0;
    const controller = new AbortController();
    const { signal } = controller;
    element.addEventListener(
      'pointerenter',
      (event) => {
        if (event.pointerType === 'touch') return;
        window.clearTimeout(wait);
        wait = window.setTimeout(() => {
          live.hovered = true;
          peek(false);
        }, delay());
      },
      { signal },
    );
    element.addEventListener(
      'pointerleave',
      (event) => {
        window.clearTimeout(wait);
        if (event.pointerType === 'touch') return;
        live.hovered = false;
        live.quietPointer = false;
        peek(false);
      },
      { signal },
    );
    // Focus that shows (keys, a screen reader) peeks the rail; focus from a click leaves it to the pointer.
    element.addEventListener(
      'focusin',
      (event) => {
        live.keyed = event.target instanceof Element && event.target.matches(':focus-visible');
        if (live.keyed) peek(true);
      },
      { signal },
    );
    element.addEventListener(
      'focusout',
      (event) => {
        if (event.relatedTarget instanceof Node && element.contains(event.relatedTarget)) return;
        live.keyed = false;
        live.quietFocus = false;
        peek(true);
      },
      { signal },
    );
    element.addEventListener(
      'keydown',
      (event) => {
        if (event.key !== 'Escape' || !live.peeking || menuOpen(element)) return;
        live.quietFocus = live.keyed;
        live.quietPointer = live.hovered;
        peek(true);
      },
      { signal },
    );
    // A menu closing may end the peek; toggle events do not bubble, so they are caught on the way down.
    document.addEventListener('toggle', () => peek(false), { capture: true, signal });
    // Made after the listeners above, so a peek starts before a tooltip would show.
    const tips = tooltips(element, { selector: RAIL_ITEMS, side: 'end', describe: false, text: nameOf });
    live.tips = tips;
    return () => {
      controller.abort();
      window.clearTimeout(wait);
      tips.destroy();
      Object.assign(live, {
        hovered: false,
        keyed: false,
        quietPointer: false,
        quietFocus: false,
        sidenav: null,
        tips: null,
      });
      // Gone, the side nav leaves no peek behind.
      peek(false);
    };
  }, [liveOf, peek, delay]);

  return <div {...props} ref={merged} className={cx('cz-sidenav', className)} />;
}

/** The side nav's head, as tall as the top bar: a workspace switcher or the app's mark. */
export function SidenavHead({ className, ...props }: ComponentProps<'div'>) {
  return <div {...props} className={cx('cz-sidenav-head', className)} />;
}

/**
 * The side nav's list of places. Give it an aria-label. One plate rests on the current item and follows the pointer;
 * in the rail it rests on the current item's group.
 */
export function SidenavBody({ className, ref, ...props }: ComponentProps<'nav'>) {
  const shell = useShell('SidenavBody');
  const { folded } = shell;
  const own = useRef<HTMLElement>(null);
  const merged = useMergedRef(own, ref);
  const plate = useRef<Glide | null>(null);

  useEffect(() => {
    const body = own.current;
    if (!body) return;
    // The deepest current item that shows: in the rail, a sub-item's own group.
    const current = (): Element | undefined =>
      [...body.querySelectorAll(CURRENT)].filter((item) => !folded() || hasIcon(item)).at(-1);
    const glider = glide(body, { items: '.cz-nav-item', selected: current, hover: true });
    // Items become current by the app's own renders; the plate follows them there.
    const observer = new MutationObserver(() => glider.select());
    observer.observe(body, { subtree: true, attributeFilter: ['aria-current'] });
    plate.current = glider;
    return () => {
      observer.disconnect();
      glider.destroy();
      plate.current = null;
    };
  }, [folded]);
  // Opening or folding shows other items, so the plate moves too: at once when the change landed at once.
  useLayoutEffect(() => {
    plate.current?.select({ instant: Boolean(own.current?.closest('[data-cz-instant]')) });
  }, [shell.state]);

  return <nav {...props} ref={merged} className={cx('cz-sidenav-body', className)} />;
}

/** The side nav's foot: the account, help or settings. */
export function SidenavFoot({ className, ...props }: ComponentProps<'div'>) {
  return <div {...props} className={cx('cz-sidenav-foot', className)} />;
}

/**
 * The collapse button: folds the side nav to a rail and opens it again. It leads the top bar, and its name is the
 * shell's collapseLabel or expandLabel, by state. Its icon turns to face the way the side nav will go.
 */
export function SidenavToggle({ className, onClick, children, ...props }: ComponentProps<'button'>) {
  const shell = useShell('SidenavToggle');
  const words = shell.state === 'rail' ? shell.expandLabel : shell.collapseLabel;
  return (
    <button
      type="button"
      data-variant="ghost"
      data-tone="neutral"
      data-icon=""
      {...props}
      className={cx('cz-button', 'cz-sidenav-toggle', className)}
      aria-label={words ?? props['aria-label']}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) shell.toggle();
      }}
    >
      {children ?? (
        <svg className="cz-icon" viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" />
          <path d="M9.5 4.5v15M16 10l-2 2 2 2" />
        </svg>
      )}
    </button>
  );
}

export interface NavItemProps extends ComponentProps<'a'> {
  /** An svg or an avatar. Items without one are sub-items: they start at the labels, and fold away in the rail. */
  readonly icon?: ReactNode;
  /** A small number at the end, such as unread items. */
  readonly count?: ReactNode;
  /** The place the app is on: the plate rests on it. Default: false. */
  readonly current?: boolean;
  /** The router's link component, drawn in place of the anchor with the same props. Default: a. */
  readonly render?: ElementType;
}

/**
 * A click handler that keeps a press on an item marked aria-disabled from going anywhere, then runs the item's own. A
 * link with aria-disabled stays focusable, so it can be found, but it is no way to its page.
 */
const holdDisabled =
  (onClick: MouseEventHandler<HTMLAnchorElement> | undefined): MouseEventHandler<HTMLAnchorElement> =>
  (event) => {
    if (event.currentTarget.getAttribute('aria-disabled') === 'true') {
      event.preventDefault();
      return;
    }
    onClick?.(event);
  };

/** A place in the side nav: its icon, its label and an optional count. In the rail the icon stands alone. */
export function NavItem({
  icon,
  count,
  current = false,
  render: Anchor = 'a',
  className,
  children,
  onClick,
  ...props
}: NavItemProps) {
  return (
    <Anchor
      aria-current={current ? 'page' : undefined}
      {...props}
      className={cx('cz-nav-item', className)}
      onClick={holdDisabled(onClick)}
    >
      {icon}
      <span className="cz-nav-label">{children}</span>
      {count === undefined ? null : <span className="cz-nav-count">{count}</span>}
    </Anchor>
  );
}

export interface NavSectionProps extends ComponentProps<'div'> {
  /** A small button at the end, such as one that adds to the section; give it the cz-nav-action class. */
  readonly action?: ReactNode;
}

/** A small heading over a group of items, on the labels' start line, with an optional action at its end. */
export function NavSection({ action, className, children, ...props }: NavSectionProps) {
  return (
    <div {...props} className={cx('cz-nav-section', className)}>
      <span>{children}</span>
      {action}
    </div>
  );
}

/** A gap between groups that need no heading. */
export function NavGap({ className, ...props }: ComponentProps<'div'>) {
  return <div role="none" {...props} className={cx('cz-nav-gap', className)} />;
}

/** The top bar: the collapse button first, then a title or breadcrumbs, and actions at the end. */
export function Topbar({ className, ...props }: ComponentProps<'header'>) {
  return <header {...props} className={cx('cz-topbar', className)} />;
}

/** The page's title in the top bar. */
export function TopbarTitle({ className, ...props }: ComponentProps<'span'>) {
  return <span {...props} className={cx('cz-topbar-title', className)} />;
}

/** The top bar's actions, at its end. */
export function TopbarActions({ className, ...props }: ComponentProps<'div'>) {
  return <div {...props} className={cx('cz-topbar-actions', className)} />;
}

/** The main area. When the shell is the page, give it role="main". */
export function Main({ className, ...props }: ComponentProps<'div'>) {
  return <div {...props} className={cx('cz-main', className)} />;
}

const TABBAR_CURRENT = '.cz-tabbar-item[aria-current]:not([aria-current="false"])';

/**
 * The phone's navigation: a few places at the foot, shown where the side nav is not. Give it an aria-label. One plate
 * rests on the current place and glides to the next one as it becomes current; a finger never drags it.
 */
export function Tabbar({ className, ref, ...props }: ComponentProps<'nav'>) {
  const own = useRef<HTMLElement>(null);
  const merged = useMergedRef(own, ref);

  useEffect(() => {
    const bar = own.current;
    if (!bar) return;
    const glider = glide(bar, {
      items: '.cz-tabbar-item',
      selected: () => bar.querySelector(TABBAR_CURRENT),
      hover: true,
    });
    // Places become current by the app's own renders, or a page transition; the plate follows them there.
    const observer = new MutationObserver(() => glider.select());
    observer.observe(bar, { subtree: true, attributeFilter: ['aria-current'] });
    return () => {
      observer.disconnect();
      glider.destroy();
    };
  }, []);

  return <nav {...props} ref={merged} className={cx('cz-tabbar', className)} />;
}

export interface TabbarItemProps extends ComponentProps<'a'> {
  /** The place's icon, an svg. */
  readonly icon?: ReactNode;
  /** The place the app is on. Default: false. */
  readonly current?: boolean;
  /** The router's link component, drawn in place of the anchor with the same props. Default: a. */
  readonly render?: ElementType;
}

/** A place in the tab bar: its icon over a short label. Five places at most. */
export function TabbarItem({
  icon,
  current = false,
  render: Anchor = 'a',
  className,
  children,
  onClick,
  ...props
}: TabbarItemProps) {
  return (
    <Anchor
      aria-current={current ? 'page' : undefined}
      {...props}
      className={cx('cz-tabbar-item', className)}
      onClick={holdDisabled(onClick)}
    >
      {icon}
      <span>{children}</span>
    </Anchor>
  );
}
