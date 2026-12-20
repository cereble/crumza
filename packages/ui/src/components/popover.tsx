'use client';

import {
  type ComponentProps,
  createContext,
  type ReactElement,
  type ReactNode,
  use,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useReducer,
  useRef,
} from 'react';
import { createPortal } from 'react-dom';
import { follow, placeBelow, rtl } from '../lib/dom.ts';
import { cx, useControllable, useMergedRef } from '../lib/react.ts';
import { Button, type ButtonProps } from './button.tsx';

/**
 * What the parts of a popover share. A trigger of your own takes `id` as its popoverTarget and `anchor` as its
 * anchor-name.
 */
export interface PopoverState {
  /** The panel's id, which its trigger names in popoverTarget. */
  readonly id: string;
  /** The anchor name that ties the panel to its trigger. */
  readonly anchor: string;
  readonly open: boolean;
  /** Opens or closes the popover, as a button inside it does when its job is done. */
  readonly setOpen: (open: boolean) => void;
  /** Whether the parent keeps the open state: then the panel opens and closes only as `open` says. */
  readonly controlled: boolean;
}

const PopoverContext = createContext<PopoverState | null>(null);

/** The popover around the caller: whether it is open, and a way to open or close it. */
export function usePopover(): PopoverState {
  const state = use(PopoverContext);
  if (!state) throw new Error('Popover parts and usePopover() go inside <Popover>.');
  return state;
}

export interface PopoverProps {
  /** Whether it is open, when the parent keeps it. */
  readonly open?: boolean;
  /** Whether it starts open, when the popover keeps its own state. Default: false. */
  readonly defaultOpen?: boolean;
  /** Called when it opens or closes, by its trigger, a click outside or Escape too. */
  readonly onOpenChange?: (open: boolean) => void;
  /** A PopoverTrigger, then a PopoverContent or a Menu. */
  readonly children?: ReactNode;
}

/**
 * A small panel tied to a button. It is a native popover, so the browser closes it on Escape or a click outside. This
 * part holds the open state and draws nothing; PopoverTrigger and PopoverContent (or a Menu) go inside.
 */
export function Popover({ open, defaultOpen = false, onOpenChange, children }: PopoverProps): ReactElement {
  const [current, setOpen] = useControllable(open, defaultOpen, onOpenChange);
  const id = useId();
  const controlled = open !== undefined;
  const state = useMemo<PopoverState>(
    // An anchor name is a CSS ident, so anything an ident cannot hold is left out of it.
    () => ({ id, anchor: `--cz-anchor${id.replace(/[^\w-]/g, '')}`, open: current, setOpen, controlled }),
    [id, current, setOpen, controlled],
  );
  return <PopoverContext value={state}>{children}</PopoverContext>;
}

export type PopoverTriggerProps = ButtonProps;

/** The button that opens and closes the popover. It shows `data-open` while it is open, so a chevron can turn. */
export function PopoverTrigger({ style, ...props }: PopoverTriggerProps): ReactElement {
  const popover = usePopover();
  return (
    <Button
      {...props}
      popoverTarget={popover.id}
      data-open={popover.open ? '' : undefined}
      style={{ ...style, anchorName: popover.anchor }}
    />
  );
}

type Side = 'below' | 'above';
type Align = 'start' | 'center' | 'end';

export interface PopoverContentProps extends Omit<ComponentProps<'div'>, 'id'> {
  /** The side of the trigger it opens on; it flips to the other side when there is no room. Default: below. */
  readonly side?: Side;
  /** The edge of the trigger it lines up with. Default: start. */
  readonly align?: Align;
  /**
   * An element to render it in, such as a scaled preview, so it takes that element's zoom, theme and direction. It
   * still shows in the top layer. Default: none, rendered in place.
   */
  readonly container?: HTMLElement | null;
}

const SPAN: Record<Align, string> = { start: 'span-inline-end', center: 'center', end: 'span-inline-start' };

/** Where it sits by its trigger, for CSS anchor positioning. Below and from the start is the stylesheet's own. */
const area = (side: Side, align: Align): string | undefined =>
  side === 'below' && align === 'start'
    ? undefined
    : `${side === 'above' ? 'block-start' : 'block-end'} ${SPAN[align]}`;

/** The corner it grows from: top or bottom by where there is room, and the edge of the trigger it lines up with. */
function originOf(trigger: Element, side: Side, align: Align): string {
  const rect = trigger.getBoundingClientRect();
  const below = side === 'below' ? rect.bottom + 260 < innerHeight : rect.top - 260 < 0;
  const start = rtl(trigger) ? 'right' : 'left';
  const end = rtl(trigger) ? 'left' : 'right';
  return `${below ? 'top' : 'bottom'} ${align === 'center' ? 'center' : align === 'end' ? end : start}`;
}

/** The button that names the panel in popovertarget, if there is one. */
const opener = (panel: HTMLElement): HTMLElement | null =>
  document.querySelector<HTMLElement>(`[popovertarget="${CSS.escape(panel.id)}"]`);

/**
 * The panel. It grows out of the side of its trigger with a small blur clearing, its children settle one after
 * another, and it leaves quicker than it came. Where CSS anchor positioning is missing, script places it on the side
 * and at the edge asked for.
 */
export function PopoverContent({
  side = 'below',
  align = 'start',
  container,
  className,
  style,
  onBeforeToggle,
  onToggle,
  ref,
  children,
  ...props
}: PopoverContentProps): ReactElement {
  const { id, anchor, open, setOpen, controlled } = usePopover();
  const own = useRef<HTMLDivElement>(null);
  const merged = useMergedRef(own, ref);
  // Bumped when the browser closes a panel its parent keeps open, so the state is put back on the page.
  const [check, recheck] = useReducer((count: number) => count + 1, 0);
  // The ask a pressed trigger sends a parent that keeps the state, held until the press is over.
  const asking = useRef(0);
  useEffect(() => () => window.clearTimeout(asking.current), []);

  // The open state drives the native popover; the browser closing it on its own comes back through toggle. A new
  // container draws a new panel, which opens too if it should.
  useLayoutEffect(() => {
    const panel = own.current;
    if (!panel || panel.matches(':popover-open') === open) return;
    if (open) panel.showPopover();
    else panel.hidePopover();
  }, [open, container, check]);

  // Where CSS anchor positioning is missing, script keeps the open panel by its trigger as the page scrolls, on the
  // side and at the edge asked for.
  useLayoutEffect(() => {
    const panel = own.current;
    const trigger = panel ? opener(panel) : null;
    if (!open || !panel || !trigger) return;
    return follow(trigger, panel, (target, floating) => placeBelow(target, floating, { side, align }));
  }, [open, container, side, align]);

  // Children settle one after another, each by its place.
  useLayoutEffect(() => {
    const parts = [...(own.current?.children ?? [])].filter((part) => !part.classList.contains('cz-glide'));
    parts.forEach((part, i) => {
      if (part instanceof HTMLElement) part.style.setProperty('--cz-index', String(i));
    });
  });

  const panel = (
    <div
      popover="auto"
      {...props}
      ref={merged}
      id={id}
      className={cx('cz-popover', className)}
      style={{ ...style, positionAnchor: anchor, positionArea: area(side, align) }}
      onBeforeToggle={(event) => {
        // React hands a popover inside this one its toggles too; they are that one's own.
        if (event.target !== event.currentTarget) return;
        onBeforeToggle?.(event);
        // A parent that keeps the state decides: its trigger only asks, and the panel opens once open says so. The
        // parent is asked once this event is over: its yes shows the panel, and the browser refuses to show a panel
        // again while it is still deciding whether to show it.
        if (event.newState === 'open' && controlled && !open) {
          event.preventDefault();
          window.clearTimeout(asking.current);
          asking.current = window.setTimeout(() => setOpen(true));
          return;
        }
        const trigger = opener(event.currentTarget);
        if (event.newState === 'open' && trigger) {
          event.currentTarget.style.setProperty('--cz-origin', originOf(trigger, side, align));
        }
      }}
      onToggle={(event) => {
        if (event.target !== event.currentTarget) return;
        onToggle?.(event);
        const shown = event.newState === 'open';
        setOpen(shown);
        // Closed by the browser (Escape, a click outside) while the parent keeps it open: it opens again.
        if (controlled && shown !== open) recheck();
      }}
    >
      {children}
    </div>
  );
  return container ? createPortal(panel, container) : panel;
}
