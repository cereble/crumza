'use client';

import {
  type ComponentProps,
  createContext,
  type ReactElement,
  type ReactNode,
  type RefObject,
  use,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { follow, origin, placeBelow } from '../lib/dom.ts';
import { claimEscape } from '../lib/overlays.ts';
import { cx, useLatest, useMergedRef } from '../lib/react.ts';
import { Popover, PopoverContent, usePopover } from './popover.tsx';

interface HoverCardState {
  readonly trigger: RefObject<HTMLAnchorElement | null>;
  readonly content: RefObject<HTMLDivElement | null>;
  /** Shows the card now. */
  readonly show: () => void;
  /** Shows the card after the wait, unless the pointer leaves first. */
  readonly enter: () => void;
  /** Hides the card after the grace period, unless the pointer comes back. */
  readonly leave: () => void;
  /** Keeps the card: the pointer came back in time. */
  readonly stay: () => void;
  /** Focus left the link or the card: hides it after the grace period, unless focus went to the other. */
  readonly blur: (to: EventTarget | null) => void;
}

const HoverCardContext = createContext<HoverCardState | null>(null);

function useHoverCard(part: string): HoverCardState {
  const state = use(HoverCardContext);
  if (!state) throw new Error(`<${part}> goes inside <HoverCard>.`);
  return state;
}

export interface HoverCardProps {
  /** How long the pointer rests on the link before the card shows, in milliseconds. Default: 500. */
  readonly delay?: number;
  /** How long the card stays once the pointer or focus leaves, in milliseconds, to cross over to it. Default: 250. */
  readonly grace?: number;
  /** A HoverCardTrigger and a HoverCardContent. */
  readonly children?: ReactNode;
}

/**
 * A richer preview of a person or a link. After a short wait on the link, or at once when keyboard focus lands on it,
 * the card grows out of it. It stays while the pointer is on either, and leaves after a grace period or on Escape. A
 * finger never hovers: on a touch screen a tap follows the link. This part holds the state and draws nothing;
 * HoverCardTrigger and HoverCardContent go inside.
 */
export function HoverCard({ delay = 500, grace = 250, children }: HoverCardProps): ReactElement {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLAnchorElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const wait = useRef(0);
  const away = useRef(0);
  const timing = useLatest({ delay, grace });

  const state = useMemo<HoverCardState>(() => {
    const show = (): void => {
      window.clearTimeout(away.current);
      setOpen(true);
    };
    const hide = (): void => {
      window.clearTimeout(wait.current);
      setOpen(false);
    };
    const leave = (): void => {
      window.clearTimeout(wait.current);
      window.clearTimeout(away.current);
      away.current = window.setTimeout(hide, timing.current.grace);
    };
    return {
      trigger,
      content,
      show,
      enter: () => {
        window.clearTimeout(away.current);
        wait.current = window.setTimeout(show, timing.current.delay);
      },
      leave,
      stay: () => window.clearTimeout(away.current),
      // Focus may move from the link into the card and back, and the card stays while it does.
      blur: (to) => {
        if (to instanceof Node && (content.current?.contains(to) || to === trigger.current)) return;
        leave();
      },
    };
  }, [timing]);

  // Escape calls off a card about to show. The timers end with it.
  useEffect(() => {
    const dismiss = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') window.clearTimeout(wait.current);
    };
    document.addEventListener('keydown', dismiss);
    return () => {
      document.removeEventListener('keydown', dismiss);
      window.clearTimeout(wait.current);
      window.clearTimeout(away.current);
    };
  }, []);
  // A shown card takes Escape from the moment it shows, and uses it up, so a dialog around it stays open.
  useLayoutEffect(() => {
    const card = content.current;
    if (!open || !card) return;
    return claimEscape(card, () => setOpen(false));
  }, [open]);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <HoverCardContext value={state}>{children}</HoverCardContext>
    </Popover>
  );
}

export type HoverCardTriggerProps = ComponentProps<'a'>;

/** The link the card grows out of. */
export function HoverCardTrigger({
  href,
  className,
  style,
  ref,
  onPointerEnter,
  onPointerLeave,
  onFocus,
  onBlur,
  ...props
}: HoverCardTriggerProps): ReactElement {
  const card = useHoverCard('HoverCardTrigger');
  const popover = usePopover();
  const merged = useMergedRef(card.trigger, ref);
  return (
    <a
      {...props}
      ref={merged}
      href={href}
      className={cx('cz-link', className)}
      style={{ ...style, anchorName: popover.anchor }}
      onPointerEnter={(event) => {
        onPointerEnter?.(event);
        if (event.pointerType !== 'touch') card.enter();
      }}
      onPointerLeave={(event) => {
        onPointerLeave?.(event);
        if (event.pointerType !== 'touch') card.leave();
      }}
      onFocus={(event) => {
        onFocus?.(event);
        if (event.currentTarget.matches(':focus-visible')) card.show();
      }}
      onBlur={(event) => {
        onBlur?.(event);
        card.blur(event.relatedTarget);
      }}
    />
  );
}

export type HoverCardContentProps = Omit<ComponentProps<'div'>, 'id' | 'popover'>;

/** The card: a manual popover under its link, kept open while the pointer is on it. */
export function HoverCardContent({
  className,
  ref,
  onBeforeToggle,
  onPointerEnter,
  onPointerLeave,
  onFocus,
  onBlur,
  ...props
}: HoverCardContentProps): ReactElement {
  const card = useHoverCard('HoverCardContent');
  const { open } = usePopover();
  const own = useRef<HTMLDivElement>(null);
  const merged = useMergedRef(own, card.content, ref);

  // Where CSS anchor positioning is missing, script keeps the card under its link as soon as it shows.
  useLayoutEffect(() => {
    const trigger = card.trigger.current;
    const panel = own.current;
    if (!open || !trigger || !panel) return;
    return follow(trigger, panel, (target, floating) => placeBelow(target, floating, 6));
  }, [open, card.trigger]);

  return (
    <PopoverContent
      {...props}
      popover="manual"
      ref={merged}
      className={cx('cz-hovercard', className)}
      onBeforeToggle={(event) => {
        onBeforeToggle?.(event);
        const trigger = card.trigger.current;
        if (event.newState === 'open' && trigger) {
          event.currentTarget.style.setProperty('--cz-origin', origin(trigger, 220));
        }
      }}
      onPointerEnter={(event) => {
        onPointerEnter?.(event);
        if (event.pointerType !== 'touch') card.stay();
      }}
      onPointerLeave={(event) => {
        onPointerLeave?.(event);
        if (event.pointerType !== 'touch') card.leave();
      }}
      onFocus={(event) => {
        onFocus?.(event);
        card.stay();
      }}
      onBlur={(event) => {
        onBlur?.(event);
        card.blur(event.relatedTarget);
      }}
    />
  );
}
