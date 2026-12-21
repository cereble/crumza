'use client';

import {
  type ComponentProps,
  type ReactElement,
  type ToggleEvent,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { cx, useMergedRef } from '../lib/react.ts';
import { Menu, type MenuEntry, type MenuSelectDetail } from './menu.tsx';
import { Popover } from './popover.tsx';

export interface ContextMenuProps extends Omit<ComponentProps<'section'>, 'onSelect'> {
  /** The menu's rows, as in Menu: rows, groups and submenus, with 'gap' or 'separator' between groups. */
  readonly items: readonly MenuEntry[];
  /** Called with the chosen row, as in Menu, with the new state of a check or radio row. */
  readonly onSelect?: ((detail: MenuSelectDetail) => void) | undefined;
  /** How long a touch rests on the area before the menu opens, in milliseconds. Default: 550. */
  readonly longPress?: number;
}

interface Point {
  readonly x: number;
  readonly y: number;
}

/**
 * An area with a context menu. A right click, a long press, or the Menu key (or Shift+F10) opens the menu where the
 * pointer is, growing from that point and flipping to stay on screen. The menu is a manual popover with its own
 * dismissal (Escape, a press or a wheel outside, resizing or leaving the window), because the browser's own would
 * close it as the button or finger lifts. However it closes, focus that was in it comes back to the area.
 */
export function ContextMenu({
  items,
  onSelect,
  longPress = 550,
  className,
  children,
  ref,
  onContextMenu,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  onPointerCancel,
  onKeyDown,
  ...props
}: ContextMenuProps): ReactElement {
  const own = useRef<HTMLElement>(null);
  const merged = useMergedRef(own, ref);
  const menu = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  // Where it was last asked to open; a new point each time, so opening again moves it.
  const [at, setAt] = useState<Point | null>(null);
  const press = useRef(0);
  const start = useRef<Point>({ x: 0, y: 0 });
  const hadFocus = useRef(false);

  const openAt = (x: number, y: number): void => {
    setAt({ x, y });
    setOpen(true);
  };
  const cancelPress = (): void => window.clearTimeout(press.current);

  // Once it shows at the point and its size is known, it flips away from the edges it would cross.
  useLayoutEffect(() => {
    const panel = menu.current;
    if (!open || !at || !panel) return;
    const { x, y } = at;
    panel.style.setProperty('--cz-at-x', `${x}px`);
    panel.style.setProperty('--cz-at-y', `${y}px`);
    const rect = panel.getBoundingClientRect();
    const flipX = x + rect.width > innerWidth - 8;
    const flipY = y + rect.height > innerHeight - 8;
    if (flipX) panel.style.setProperty('--cz-at-x', `${Math.max(8, x - rect.width)}px`);
    if (flipY) panel.style.setProperty('--cz-at-y', `${Math.max(8, y - rect.height)}px`);
    panel.style.setProperty('--cz-origin', `${flipY ? 'bottom' : 'top'} ${flipX ? 'right' : 'left'}`);
  }, [open, at]);

  // While it is open: Escape, a press or a wheel outside, resizing or leaving the window close it.
  useEffect(() => {
    if (!open) return;
    const controller = new AbortController();
    const { signal } = controller;
    const close = (): void => setOpen(false);
    const outside = (event: Event): void => {
      if (!(event.target instanceof Node && menu.current?.contains(event.target))) close();
    };
    document.addEventListener('pointerdown', outside, { capture: true, signal });
    // A wheel outside means the reader wants the page back; the page scrolling on its own does not.
    document.addEventListener('wheel', outside, { capture: true, passive: true, signal });
    document.addEventListener(
      'keydown',
      (event) => {
        if (event.key !== 'Escape') return;
        // With a submenu open, Escape closes that one alone, as the browser already does for it.
        if (menu.current?.querySelector('.cz-menu:popover-open')) return;
        event.preventDefault();
        close();
      },
      { signal },
    );
    for (const type of ['blur', 'resize'] as const) window.addEventListener(type, close, { signal });
    return () => controller.abort();
  }, [open]);

  useEffect(() => () => window.clearTimeout(press.current), []);

  // However the menu closes, a choice included, focus that was in it goes back to the area instead of the page. Focus
  // that stayed on the menu as it fades out counts as lost too; focus that moved somewhere else on purpose stays.
  // Only the menu's own toggles count, not those of a submenu inside it.
  const beforeToggle = (event: ToggleEvent<HTMLDivElement>): void => {
    if (event.target !== event.currentTarget) return;
    if (event.newState === 'closed') hadFocus.current = event.currentTarget.contains(document.activeElement);
  };
  const toggle = (event: ToggleEvent<HTMLDivElement>): void => {
    if (event.target !== event.currentTarget || event.newState !== 'closed') return;
    const active = document.activeElement;
    const lost = active === null || active === document.body || event.currentTarget.contains(active);
    if (hadFocus.current && lost) own.current?.focus({ preventScroll: true });
    hadFocus.current = false;
  };

  return (
    <>
      {/* biome-ignore lint/a11y/noStaticElementInteractions: a right click, long press or Menu key opens the menu */}
      <section
        // biome-ignore lint/a11y/noNoninteractiveTabindex: a focus stop, so the Menu key can open the context menu
        tabIndex={0}
        {...props}
        ref={merged}
        className={cx('cz-context', className)}
        data-open={open ? '' : undefined}
        onContextMenu={(event) => {
          onContextMenu?.(event);
          event.preventDefault();
          cancelPress();
          openAt(event.clientX, event.clientY);
        }}
        onPointerDown={(event) => {
          onPointerDown?.(event);
          if (event.pointerType !== 'touch') return;
          const point = { x: event.clientX, y: event.clientY };
          start.current = point;
          press.current = window.setTimeout(() => openAt(point.x, point.y), longPress);
        }}
        onPointerMove={(event) => {
          onPointerMove?.(event);
          if (Math.hypot(event.clientX - start.current.x, event.clientY - start.current.y) > 10) cancelPress();
        }}
        onPointerUp={(event) => {
          onPointerUp?.(event);
          cancelPress();
        }}
        onPointerCancel={(event) => {
          onPointerCancel?.(event);
          cancelPress();
        }}
        onKeyDown={(event) => {
          onKeyDown?.(event);
          const menuKey = event.key === 'ContextMenu' || (event.shiftKey && event.key === 'F10');
          if (event.defaultPrevented || !menuKey) return;
          event.preventDefault();
          const rect = event.currentTarget.getBoundingClientRect();
          openAt(rect.left + 16, rect.top + 16);
        }}
      >
        {children}
      </section>
      <Popover open={open} onOpenChange={setOpen}>
        <Menu
          ref={menu}
          popover="manual"
          data-at=""
          items={items}
          onSelect={onSelect}
          onBeforeToggle={beforeToggle}
          onToggle={toggle}
        />
      </Popover>
    </>
  );
}
