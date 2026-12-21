import { track } from '../dom.ts';
import { claimEscape } from '../overlays.ts';
import { animate, EASE_OUT } from './animate.ts';
import { swallowClick, trackInput, uniqueId } from './env.ts';
import { SPRING, Spring } from './spring.ts';

export interface TooltipOptions {
  /** Items that carry a tooltip; their text comes from `data-tip`. */
  readonly selector?: string;
  /** Wait before the first tooltip shows, in milliseconds. */
  readonly delay?: number;
  /** Grace period before hiding after the pointer leaves. */
  readonly grace?: number;
  /** Within this long after hiding, the next tooltip shows at once. */
  readonly skip?: number;
  /** Where the tip sits: above its item, or beside it on the inline end (the right, or the left right to left). */
  readonly side?: 'top' | 'end';
  /**
   * Ties the tip to its item with `aria-describedby`, except where the tip's words are the item's own accessible
   * name, which a screen reader would then read twice. Turn it off when every tip repeats its item's name.
   */
  readonly describe?: boolean;
  /** The tip's words for an item. By default, its `data-tip`. */
  readonly text?: (item: HTMLElement) => string;
}

export interface Tooltips {
  show(item: HTMLElement): void;
  hide(): void;
  destroy(): void;
}

/** The text a screen reader takes from an element's content: hidden parts and tips left out. */
const textOf = (node: Node): string => {
  if (node.nodeType === Node.TEXT_NODE) return node.textContent ?? '';
  if (node instanceof Element && node.matches('[aria-hidden="true"], [role="tooltip"]')) return '';
  return [...node.childNodes].map(textOf).join('');
};

/** An item's accessible name as most items get it: aria-labelledby, aria-label, then its own text. */
function nameOf(item: HTMLElement): string {
  const ids = item.getAttribute('aria-labelledby')?.split(/\s+/).filter(Boolean) ?? [];
  const labelled = ids.map((id) => item.ownerDocument.getElementById(id)?.textContent ?? '').join(' ');
  return labelled.trim() || item.getAttribute('aria-label')?.trim() || textOf(item);
}

/** Whether two strings read the same: case and runs of white space aside. */
export const sameWords = (a: string, b: string): boolean =>
  a.trim().replace(/\s+/g, ' ').toLowerCase() === b.trim().replace(/\s+/g, ' ').toLowerCase();

/** Adds or takes the tip's id in an item's own aria-describedby, keeping any description the item already had. */
function describedBy(item: HTMLElement, id: string, on: boolean): void {
  const ids = (item.getAttribute('aria-describedby') ?? '').split(/\s+/).filter((token) => token && token !== id);
  if (on) ids.push(id);
  if (ids.length > 0) item.setAttribute('aria-describedby', ids.join(' '));
  else item.removeAttribute('aria-describedby');
}

// The tooltips made for each host, so a second call on the same host hands back the first instead of a second tip.
const made = new WeakMap<HTMLElement, Tooltips>();

/**
 * One tooltip for a group of items that glides from item to item and resizes to each label. It waits on the first
 * hover, then follows at once; keyboard focus shows it at once; Escape hides it, unless a dialog or popover opened
 * over it since, which takes that Escape first (it claims Escape on the overlay stack while it shows). The pointer can
 * move onto the tip and it stays, so it can be read at any zoom. On a touch screen a tap never shows it; a finger
 * resting on an item does, and that press does not also press the item. Called again on a host that has its
 * tooltips, it returns those, with the options they were made with, until they are destroyed; once destroyed they
 * show nothing.
 */
export function tooltips(host: HTMLElement, options: TooltipOptions = {}): Tooltips {
  const existing = made.get(host);
  if (existing) return existing;
  const { selector = '[data-tip]', delay = 450, grace = 140, skip = 300, side = 'top', describe = true } = options;
  const words = options.text ?? ((item: HTMLElement): string => item.dataset.tip ?? '');
  trackInput();

  const tip = document.createElement('span');
  tip.className = 'cz-tip';
  tip.id = uniqueId('cz-tip');
  tip.setAttribute('role', 'tooltip');
  // The tip lives in the top layer, so no pane that clips and no later sibling can cut it off or cover it.
  tip.setAttribute('popover', 'manual');
  if (side === 'end') tip.dataset.side = 'end';
  const label = document.createElement('span');
  label.className = 'cz-tip-label';
  tip.append(label);
  host.append(tip);
  // An attribute rather than a class, so a framework that owns the class list cannot wipe it on render. Recorded, so
  // destroy() leaves one the page or another part set.
  const t = track();
  t.attr(host, 'data-cz-tip-host', '');

  let visible = false;
  let destroyed = false;
  let release = (): void => {};
  // Counts every show, so a fade that ends after the tip came back leaves it where it is.
  let shown = 0;
  let hiddenAt = Number.NEGATIVE_INFINITY;
  let wait = 0;
  let leave = 0;
  let owner: HTMLElement | null = null;
  // x is the point the tip hangs from: its centre above an item, or its near edge beside one.
  const place = { x: 0, width: 0, y: 0, dir: 1 };
  const paint = (): void => {
    const left = side === 'top' ? place.x - place.width / 2 : place.dir > 0 ? place.x : place.x - place.width;
    tip.style.translate = `${left}px ${place.y}px`;
    tip.style.width = `${place.width}px`;
  };
  const x = new Spring(0, {
    element: tip,
    onUpdate: (value) => {
      place.x = value;
      paint();
    },
  });
  const width = new Spring(0, {
    element: tip,
    onUpdate: (value) => {
      place.width = value;
      paint();
    },
  });
  const y = new Spring(0, {
    element: tip,
    onUpdate: (value) => {
      place.y = value;
      paint();
    },
  });

  const show = (item: HTMLElement): void => {
    // An item taken off the page while its tip waited has nowhere to show it.
    if (destroyed || !item.isConnected) return;
    window.clearTimeout(leave);
    const text = words(item);
    if (owner !== item) {
      if (owner) describedBy(owner, tip.id, false);
      owner = item;
      if (describe && !sameWords(text, nameOf(item))) describedBy(item, tip.id, true);
    }
    const changed = label.textContent !== text;
    label.textContent = text;
    shown += 1;
    try {
      if (!tip.matches(':popover-open')) tip.showPopover();
    } catch {
      return;
    }
    const natural = label.offsetWidth;
    const high = tip.offsetHeight;
    const rect = item.getBoundingClientRect();
    // Above its item the tip is centred on it, never past the window's edges, and below it where there is no room.
    let anchor = Math.min(innerWidth - 4 - natural / 2, Math.max(4 + natural / 2, rect.left + rect.width / 2));
    let top = rect.top - high - 8 >= 4 ? rect.top - high - 8 : rect.bottom + 8;
    if (side === 'end') {
      // Beside it on the inline end, or the start where the end has no room.
      const rtl = getComputedStyle(item).direction === 'rtl';
      const fitsEnd = rtl ? rect.left - 8 - natural >= 4 : rect.right + 8 + natural <= innerWidth - 4;
      place.dir = (rtl ? -1 : 1) * (fitsEnd ? 1 : -1);
      anchor = place.dir > 0 ? rect.right + 8 : rect.left - 8;
      tip.style.transformOrigin = place.dir > 0 ? 'left center' : 'right center';
      top = rect.top + (rect.height - high) / 2;
    }
    if (!visible) {
      visible = true;
      x.jump(anchor);
      y.jump(top);
      width.jump(natural);
      tip.dataset.shown = '';
      // Escape is the tip's while it shows and nothing opened over it: it hides the tip, and the dialog or menu around
      // the item stays for the next one.
      release = claimEscape(tip, hide);
      return;
    }
    x.to(anchor, SPRING.smooth);
    y.to(top, SPRING.smooth);
    width.to(natural, SPRING.smooth);
    if (changed)
      void animate(label, { opacity: [0, 1], translate: ['0 3px', '0 0'] }, { duration: 160, easing: EASE_OUT });
  };
  const hide = (): void => {
    window.clearTimeout(wait);
    if (!visible) return;
    visible = false;
    release();
    release = () => {};
    hiddenAt = performance.now();
    delete tip.dataset.shown;
    delete tip.dataset.held;
    if (owner) describedBy(owner, tip.id, false);
    owner = null;
    // Once it has faded, the tip leaves the top layer, so it shows next above anything opened since, such as a
    // dialog. Showing again before then keeps it there.
    const mine = shown;
    const leaveTopLayer = (): void => {
      if (mine !== shown || visible || !tip.matches(':popover-open')) return;
      tip.hidePopover();
    };
    void Promise.allSettled(tip.getAnimations().map((animation) => animation.finished)).then(leaveTopLayer);
  };
  const itemAt = (target: EventTarget | null): HTMLElement | null => {
    const item = target instanceof Element ? target.closest(selector) : null;
    return item instanceof HTMLElement && host.contains(item) ? item : null;
  };

  const controller = new AbortController();
  const { signal } = controller;
  // Hover belongs to a mouse or a pen. A finger shows a tip only by resting on its item, further down.
  host.addEventListener(
    'pointerover',
    (event) => {
      if (event.pointerType === 'touch') return;
      const item = itemAt(event.target);
      if (!item || item === owner) return;
      window.clearTimeout(wait);
      window.clearTimeout(leave);
      delete tip.dataset.held;
      if (visible || performance.now() - hiddenAt < skip) show(item);
      else wait = window.setTimeout(() => show(item), delay);
    },
    { signal },
  );
  host.addEventListener(
    'pointerout',
    (event) => {
      if (event.pointerType === 'touch') return;
      const item = itemAt(event.target);
      if (!item || (event.relatedTarget instanceof Node && item.contains(event.relatedTarget))) return;
      window.clearTimeout(wait);
      leave = window.setTimeout(hide, grace);
    },
    { signal },
  );
  // A click focuses its button too; only focus that shows (keys, a screen reader) brings the tip.
  host.addEventListener(
    'focusin',
    (event) => {
      const item = itemAt(event.target);
      if (item?.matches(':focus-visible')) show(item);
    },
    { signal },
  );
  tip.addEventListener('pointerenter', () => window.clearTimeout(leave), { signal });
  tip.addEventListener(
    'pointerleave',
    () => {
      window.clearTimeout(leave);
      leave = window.setTimeout(hide, grace);
    },
    { signal },
  );
  host.addEventListener('focusout', hide, { signal });
  // Pinned to the window, a shown tip would drift off its item as anything scrolls, so it goes; a tip still waiting
  // to show measures where its item is when it does.
  window.addEventListener('scroll', () => visible && hide(), { capture: true, passive: true, signal });

  // A tap never shows a tip, and a tip a finger brought lets every tap through. A finger that rests on an item for the
  // wait shows its tip, which stays a moment after the finger lifts; that press was to read, so it does not also
  // press the item.
  let resting = 0;
  let pressing = false;
  let held: HTMLElement | null = null;
  let from = { x: 0, y: 0 };
  const settle = (): void => {
    window.clearTimeout(resting);
    pressing = false;
  };
  host.addEventListener(
    'pointerdown',
    (event) => {
      hide();
      settle();
      held = null;
      const item = event.pointerType === 'touch' ? itemAt(event.target) : null;
      if (!item) return;
      from = { x: event.clientX, y: event.clientY };
      pressing = true;
      resting = window.setTimeout(() => {
        held = item;
        show(item);
        tip.dataset.held = '';
      }, delay);
    },
    { signal },
  );
  host.addEventListener(
    'pointermove',
    (event) => {
      if (event.pointerType !== 'touch' || Math.hypot(event.clientX - from.x, event.clientY - from.y) <= 8) return;
      settle();
    },
    { signal },
  );
  host.addEventListener('pointercancel', settle, { signal });
  // The system's own long-press menu, which can come before the tip does, would cover what the finger is reading.
  host.addEventListener(
    'contextmenu',
    (event) => {
      if (pressing || 'held' in tip.dataset) event.preventDefault();
    },
    { signal },
  );
  host.addEventListener(
    'pointerup',
    () => {
      settle();
      if (!held) return;
      held = null;
      swallowClick();
      window.clearTimeout(leave);
      leave = window.setTimeout(hide, 1500);
    },
    { signal },
  );

  const instance: Tooltips = {
    show,
    hide,
    destroy: () => {
      if (made.get(host) === instance) made.delete(host);
      destroyed = true;
      release();
      controller.abort();
      window.clearTimeout(wait);
      window.clearTimeout(leave);
      window.clearTimeout(resting);
      x.stop();
      y.stop();
      width.stop();
      if (owner) describedBy(owner, tip.id, false);
      owner = null;
      visible = false;
      tip.remove();
      t();
    },
  };
  made.set(host, instance);
  return instance;
}
