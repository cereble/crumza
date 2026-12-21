import { anchor, follow, noop, origin, placeBelow, track } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import type { Disposer } from '../lib/motion/env.ts';
import { claimEscape } from '../lib/overlays.ts';

const byId = (id: string | undefined): HTMLElement | null => (id ? document.getElementById(id) : null);

/** The inline styles script placement writes where CSS anchor positioning is missing. */
const PLACED = ['position', 'margin', 'top', 'left'] as const;

/**
 * A hover card: after a short wait on `trigger`, or at once when focus lands on it, `card` (a `popover="manual"`)
 * grows out of it. It stays while the pointer is on either, and leaves after a grace period or on Escape, which it
 * uses up: a dialog around it stays open. A finger never hovers: on a touch screen a tap follows the link, as links
 * do there.
 */
export function hoverCard(
  trigger: HTMLElement,
  card: HTMLElement,
  options: { readonly delay?: number; readonly grace?: number } = {},
): Disposer {
  const { delay = 500, grace = 250 } = options;
  const controller = new AbortController();
  const { signal } = controller;
  const t = track(signal);
  const untie = anchor(trigger, card);
  let wait = 0;
  let leave = 0;
  let unfollow: Disposer = noop;
  let release: () => void = noop;
  const hide = (): void => {
    window.clearTimeout(wait);
    release();
    release = noop;
    unfollow();
    unfollow = noop;
    if (card.matches(':popover-open')) card.hidePopover();
  };
  const show = (): void => {
    window.clearTimeout(leave);
    if (card.matches(':popover-open')) return;
    t.style(card, '--cz-origin', origin(trigger, 220));
    card.showPopover();
    for (const property of PLACED) t.style(card, property, card.style.getPropertyValue(property) || null);
    unfollow = follow(trigger, card, (target, floating) => placeBelow(target, floating, 6));
    // Escape is the card's while it shows: it closes the card and nothing under it.
    release = claimEscape(card, hide);
  };
  const later = (): void => {
    window.clearTimeout(wait);
    window.clearTimeout(leave);
    leave = window.setTimeout(hide, grace);
  };
  const mouse = (run: () => void) => (event: PointerEvent) => {
    if (event.pointerType !== 'touch') run();
  };
  trigger.addEventListener(
    'pointerenter',
    mouse(() => {
      window.clearTimeout(leave);
      wait = window.setTimeout(show, delay);
    }),
    { signal },
  );
  trigger.addEventListener('pointerleave', mouse(later), { signal });
  card.addEventListener(
    'pointerenter',
    mouse(() => window.clearTimeout(leave)),
    { signal },
  );
  card.addEventListener('pointerleave', mouse(later), { signal });
  trigger.addEventListener('focus', () => trigger.matches(':focus-visible') && show(), { signal });
  // Focus may move from the link into the card and back, and the card stays while it does.
  const away = (event: FocusEvent): void => {
    const to = event.relatedTarget as Node | null;
    if (to && (card.contains(to) || to === trigger)) return;
    later();
  };
  trigger.addEventListener('blur', away, { signal });
  card.addEventListener('focusin', () => window.clearTimeout(leave), { signal });
  card.addEventListener('focusout', away, { signal });
  // Escape also calls off a card about to show; a shown card takes Escape through its claim.
  document.addEventListener('keydown', (event) => event.key === 'Escape' && window.clearTimeout(wait), { signal });
  return () => {
    // A card left open would have nothing to close it: no Escape, no pointer leaving.
    hide();
    window.clearTimeout(leave);
    untie();
    controller.abort();
  };
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior = {
  selector: '[data-cz-hovercard]',
  attach: (trigger) => {
    const card = byId(trigger.dataset.czHovercard);
    return card ? hoverCard(trigger, card) : noop;
  },
};
