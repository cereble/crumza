import { anchor, anchors, noop, origin, placeBelow } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import type { Disposer } from '../lib/motion/env.ts';

const byId = (id: string | undefined): HTMLElement | null => (id ? document.getElementById(id) : null);

/**
 * A hover card: after a short wait on `trigger`, or at once when focus lands on it, `card` (a `popover="manual"`)
 * grows out of it. It stays while the pointer is on either, and leaves after a grace period or on Escape. A finger
 * never hovers: on a touch screen a tap follows the link, as links do there.
 */
export function hoverCard(
  trigger: HTMLElement,
  card: HTMLElement,
  options: { readonly delay?: number; readonly grace?: number } = {},
): Disposer {
  const { delay = 500, grace = 250 } = options;
  anchor(trigger, card);
  trigger.setAttribute('aria-expanded', 'false');
  let wait = 0;
  let leave = 0;
  const show = (): void => {
    window.clearTimeout(leave);
    if (card.matches(':popover-open')) return;
    card.style.setProperty('--cz-origin', origin(trigger, 220));
    card.showPopover();
    if (!anchors()) placeBelow(trigger, card, 6);
    trigger.setAttribute('aria-expanded', 'true');
  };
  const hide = (): void => {
    window.clearTimeout(wait);
    if (!card.matches(':popover-open')) return;
    card.hidePopover();
    trigger.setAttribute('aria-expanded', 'false');
  };
  const later = (): void => {
    window.clearTimeout(wait);
    window.clearTimeout(leave);
    leave = window.setTimeout(hide, grace);
  };
  const controller = new AbortController();
  const { signal } = controller;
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
  document.addEventListener('keydown', (event) => event.key === 'Escape' && hide(), { signal });
  return () => {
    controller.abort();
    window.clearTimeout(wait);
    window.clearTimeout(leave);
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
