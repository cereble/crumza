import { closest, emit, track } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import { capture, type Disposer } from '../lib/motion/env.ts';
import { SPRING, Spring, Throw } from '../lib/motion/spring.ts';
import { onModalChange, topModal } from '../lib/overlays.ts';

export interface ToasterOptions {
  /** Toasts drawn in the tucked stack; older ones fade out behind. */
  readonly visible?: number;
  /** Time on screen in milliseconds. */
  readonly duration?: number;
  /** Space between toasts when the stack fans out. */
  readonly gap?: number;
  /** What screen readers call the list, in the page's language, unless it has an aria-label of its own. */
  readonly label?: string;
}

export interface ToastOptions {
  /**
   * Label of a single action button. A toast with an action stays until it is used, swiped or dismissed, so a
   * keyboard or screen reader user always has time to reach it.
   */
  readonly action?: string;
  readonly onAction?: () => void;
  /** Overrides the toaster's duration for this toast. A toast with an action has none. */
  readonly duration?: number;
  /** Read out at once, interrupting the screen reader, for errors that need attention. */
  readonly urgent?: boolean;
}

export interface Toast {
  readonly element: HTMLLIElement;
  dismiss(): void;
}

export interface Toaster {
  add(message: string, options?: ToastOptions): Toast;
  destroy(): void;
}

interface Entry {
  readonly element: HTMLLIElement;
  /** A toast with an action never leaves on its own. */
  readonly stays: boolean;
  remaining: number;
  started: number;
  timer: number;
  /** True while its time is not running, so pausing twice (hover, then a hidden tab) takes it off only once. */
  paused: boolean;
}

// The stack made for each list, so a second call on the same list hands back the first instead of a second stack.
const made = new WeakMap<HTMLElement, Toaster>();

/**
 * A toast stack in `list` (an `ol`): new toasts rise from below, older ones tuck behind with a sliver showing,
 * the stack fans out while hovered or focused, or on a touch screen once tapped, and a toast swipes away toward the
 * inline end, thrown at the speed of the hand. Timers pause while the stack is open or the page is hidden; a toast
 * with an action has no timer. Toasts are announced politely, or at once when `urgent`. The list is a manual popover,
 * shown in the top layer while it holds a toast, so it sits at the window's corner over anything open. While a modal
 * dialog is open the stack lives inside the one on top, so it is heard and its actions stay usable, and goes back when
 * it closes.
 * Called again on the same list, it returns the stack it made, with its first options, until that is destroyed.
 */
export function toaster(list: HTMLElement, options: ToasterOptions = {}): Toaster {
  const existing = made.get(list);
  if (existing) return existing;
  const { visible = 3, duration = 4000, gap = 8 } = options;
  const controller = new AbortController();
  const { signal } = controller;
  // What the stack writes on the list goes back when it is destroyed.
  const t = track(signal);
  const entries: Entry[] = [];
  let hovered = false;
  let focused = false;
  // A finger never hovers: a tap on the stack fans it out, and a press anywhere else tucks it back.
  let tapped = false;
  const open = (): boolean => hovered || focused || tapped;
  if (!list.hasAttribute('aria-live')) t.attr(list, 'aria-live', 'polite');
  // A manual popover, shown in the top layer while it holds a toast: there it is drawn against the window, even
  // inside a modal dialog whose box would otherwise hold it, and nothing in the page covers or clips it.
  if (list.getAttribute('popover') !== 'manual') t.attr(list, 'popover', 'manual');
  if (options.label && !list.hasAttribute('aria-label') && !list.hasAttribute('aria-labelledby')) {
    t.attr(list, 'aria-label', options.label);
  }

  const layout = (): void => {
    // Read every height first, then write, so the stack costs one layout.
    const heights = entries.map((entry) => entry.element.scrollHeight);
    const front = heights[0] ?? 0;
    const fanned = open();
    let offset = 0;
    entries.forEach((entry, i) => {
      const { style } = entry.element;
      const height = heights[i] ?? 0;
      style.zIndex = String(entries.length - i);
      style.setProperty('--_cz-o', i < visible ? '1' : '0');
      if (fanned) {
        style.setProperty('--_cz-y', `${-offset}px`);
        style.setProperty('--_cz-s', '1');
        style.setProperty('--_cz-h', `${height}px`);
        offset += height + gap;
      } else {
        style.setProperty('--_cz-y', `${-i * 10}px`);
        style.setProperty('--_cz-s', String(1 - i * 0.05));
        style.setProperty('--_cz-h', `${i === 0 ? height : front}px`);
      }
      entry.element.toggleAttribute('data-behind', !fanned && i > 0);
    });
    const tucked = front + Math.min(entries.length - 1, visible - 1) * 10;
    t.style(list, 'height', `${fanned ? Math.max(0, offset - gap) : Math.max(0, tucked)}px`);
  };

  const start = (entry: Entry): void => {
    window.clearTimeout(entry.timer);
    if (entry.stays || open() || document.hidden) return;
    entry.paused = false;
    entry.started = performance.now();
    entry.timer = window.setTimeout(() => dismiss(entry), entry.remaining);
  };
  const pause = (entry: Entry): void => {
    window.clearTimeout(entry.timer);
    if (entry.paused) return;
    entry.paused = true;
    entry.remaining = Math.max(800, entry.remaining - (performance.now() - entry.started));
  };
  const dismiss = (entry: Entry, swiped = false): void => {
    const index = entries.indexOf(entry);
    if (index < 0) return;
    entries.splice(index, 1);
    window.clearTimeout(entry.timer);
    if (entry.element.contains(document.activeElement)) handOff();
    entry.element.dataset.leaving = swiped ? 'swipe' : '';
    window.setTimeout(() => {
      entry.element.remove();
      show();
    }, 320);
    // A stack a finger fanned out tucks back once there is nothing left to fan, so the next toast keeps its time.
    if (tapped && entries.length < 2) {
      tapped = false;
      fan();
    }
    layout();
  };
  const fan = (): void => {
    const was = list.hasAttribute('data-open');
    if (was !== open()) t.attr(list, 'data-open', open() ? '' : null);
    if (was === open()) return;
    for (const entry of entries) {
      if (open()) pause(entry);
      else start(entry);
    }
    layout();
  };

  // A toast that leaves with focus in it hands focus on: to the next toast's action, or back where focus came from.
  // Firefox and WebKit fire no focusout for an element that is removed, so the stack is told here as well.
  const handOff = (): void => {
    const next = entries.map((other) => other.element.querySelector<HTMLElement>('button, a[href]')).find(Boolean);
    if (next) next.focus();
    else if (cameFrom?.isConnected) cameFrom.focus();
    else (document.activeElement as HTMLElement | null)?.blur();
    focused = list.contains(document.activeElement);
    fan();
  };

  // In the top layer while it holds a toast, even one still leaving; out of it once empty, when it stays on the page
  // as the live region the next toast is read out from.
  const show = (): void => {
    if (signal.aborted) return;
    const holds = list.querySelector(':scope > .cz-toast') !== null;
    const shown = list.matches(':popover-open');
    if (holds && !shown && list.isConnected) list.showPopover();
    else if (!holds && shown) list.hidePopover();
  };

  // While a modal dialog is open, everything outside the top one is inert: the stack lives inside it, follows the
  // stack of dialogs as they open and close, and goes home when the last one closes. Each move takes it out of the top
  // layer, so it is shown again after.
  const home = { parent: list.parentNode, next: list.nextSibling };
  const goHome = (): void => {
    if (!home.parent || list.parentNode === home.parent) return;
    // The node it sat before may have gone in the meantime; then it goes at the end.
    home.parent.insertBefore(list, home.next?.parentNode === home.parent ? home.next : null);
  };
  // A dialog that closes drops out of view at once, and the list inside it with it, while the news that it closed
  // comes a task later: its open attribute going is heard first, so the list has moved on before the next frame.
  const leaving = new MutationObserver(() => follow());
  const follow = (top: HTMLDialogElement | null = topModal()): void => {
    if (!top) goHome();
    else if (list.parentNode !== top) top.append(list);
    leaving.disconnect();
    if (top) leaving.observe(top, { attributes: true, attributeFilter: ['open'] });
    show();
  };
  const unwatch = onModalChange(follow);

  const swipe = (entry: Entry): void => {
    const { element } = entry;
    // Positive distance points toward dismissal: right, or left on a right-to-left page.
    let sign = 1;
    let startX = 0;
    // The pointer that holds the toast, or -1.
    let pointer = -1;
    const flight = new Throw();
    // Let go, the toast goes on from where the hand left it, at the hand's speed: out, or back into the stack.
    const dx = new Spring(0, {
      onUpdate: (value) => element.style.setProperty('--_cz-dx', `${value}px`),
      onRest: () => {
        delete element.dataset.thrown;
      },
    });
    element.addEventListener(
      'pointerdown',
      (event) => {
        if (event.button !== 0 || pointer !== -1 || closest(event.target, 'button')) return;
        pointer = event.pointerId;
        sign = getComputedStyle(element).direction === 'rtl' ? -1 : 1;
        // Caught on its way back, it stays where it is under the hand.
        startX = event.clientX - Math.max(0, dx.value * sign) * sign;
        flight.clear();
        flight.add(dx.value, event.timeStamp);
        dx.stop();
        capture(element, pointer);
        element.dataset.dragging = '';
      },
      { signal },
    );
    element.addEventListener(
      'pointermove',
      (event) => {
        if (event.pointerId !== pointer) return;
        const distance = (event.clientX - startX) * sign;
        // The wrong way the toast resists, so a mistaken drag feels heavy, and is thrown only as fast as it moved.
        dx.jump((distance > 0 ? distance : distance * 0.2) * sign);
        flight.add(dx.value, event.timeStamp);
      },
      { signal },
    );
    const release = (event: PointerEvent): void => {
      if (event.pointerId !== pointer) return;
      pointer = -1;
      delete element.dataset.dragging;
      element.dataset.thrown = '';
      dx.velocity = flight.velocity(event.timeStamp);
      const out = dx.value * sign > element.offsetWidth * 0.4 || dx.velocity * sign > 500;
      dx.to(out ? (element.offsetWidth + 40) * sign : 0, SPRING.smooth);
      // Under reduced motion it lands at once.
      if (dx.resting) delete element.dataset.thrown;
      if (out) dismiss(entry, true);
    };
    // A lost capture ends the drag too, so a toast never stays in a hand that has gone.
    for (const type of ['pointerup', 'pointercancel', 'lostpointercapture'] as const) {
      element.addEventListener(type, release, { signal });
    }
  };

  const add = (message: string, toastOptions: ToastOptions = {}): Toast => {
    follow();
    const element = document.createElement('li');
    element.className = 'cz-toast';
    const text = document.createElement('span');
    text.className = 'cz-toast-text';
    // The alert goes on the words, so the list still holds list items only.
    if (toastOptions.urgent) text.setAttribute('role', 'alert');
    text.textContent = message;
    element.append(text);
    const entry: Entry = {
      element,
      stays: Boolean(toastOptions.action),
      remaining: toastOptions.duration ?? duration,
      started: 0,
      timer: 0,
      paused: true,
    };
    if (toastOptions.action) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'cz-toast-action';
      button.textContent = toastOptions.action;
      button.addEventListener(
        'click',
        () => {
          toastOptions.onAction?.();
          dismiss(entry);
        },
        { signal },
      );
      element.append(button);
    }
    swipe(entry);
    entries.unshift(entry);
    list.append(element);
    show();
    layout();
    start(entry);
    for (const extra of entries.slice(visible + 2)) dismiss(extra);
    return { element, dismiss: () => dismiss(entry) };
  };

  list.addEventListener(
    'pointerenter',
    (event) => {
      if (event.pointerType === 'touch') return;
      hovered = true;
      fan();
    },
    { signal },
  );
  list.addEventListener(
    'pointerleave',
    (event) => {
      if (event.pointerType === 'touch') return;
      hovered = false;
      fan();
    },
    { signal },
  );
  // On a touch screen a tap on the tucked stack fans it out, so the toasts behind, and their actions, can be reached.
  let finger = false;
  document.addEventListener(
    'pointerdown',
    (event) => {
      finger = event.pointerType === 'touch';
      if (!tapped || (event.target instanceof Node && list.contains(event.target))) return;
      tapped = false;
      fan();
    },
    { capture: true, signal },
  );
  list.addEventListener(
    'click',
    (event) => {
      if (!finger || tapped || entries.length < 2) return;
      if (event.target instanceof Element && event.target.closest('button')) return;
      tapped = true;
      fan();
    },
    { signal },
  );
  // A keyboard user who reaches a toast gets all the time they need, as a pointer user does on hover.
  // Where focus came from, so it can go back there when the last focused toast leaves.
  let cameFrom: HTMLElement | null = null;
  list.addEventListener(
    'focusin',
    (event) => {
      const from = event.relatedTarget;
      if (!focused) cameFrom = from instanceof HTMLElement && !list.contains(from) ? from : null;
      focused = true;
      fan();
    },
    { signal },
  );
  list.addEventListener(
    'focusout',
    (event) => {
      if (event.relatedTarget instanceof Node && list.contains(event.relatedTarget)) return;
      focused = false;
      fan();
    },
    { signal },
  );
  document.addEventListener(
    'visibilitychange',
    () => {
      for (const entry of entries) {
        if (document.hidden) pause(entry);
        else start(entry);
      }
    },
    { signal },
  );

  follow();
  const stack: Toaster = {
    add,
    destroy: () => {
      if (made.get(list) === stack) made.delete(list);
      unwatch();
      leaving.disconnect();
      goHome();
      for (const entry of entries.splice(0)) {
        window.clearTimeout(entry.timer);
        entry.element.remove();
      }
      if (list.matches(':popover-open')) list.hidePopover();
      controller.abort();
    },
  };
  made.set(list, stack);
  return stack;
}

/**
 * The toaster a `data-toast` button raises its toast in: the one it names with `data-toaster` (an id), else the
 * nearest one around it, else none.
 */
function toasterFor(button: HTMLElement): HTMLElement | null {
  const named = button.dataset.toaster ? document.getElementById(button.dataset.toaster) : null;
  if (named) return named;
  // Walking out from the button, the first part of the page that holds a toaster gives it: its own child first, as
  // the body's list at the end of the page, else any inside it.
  for (let around = button.parentElement; around; around = around.parentElement) {
    const list =
      around.querySelector<HTMLElement>(':scope > .cz-toaster') ?? around.querySelector<HTMLElement>('.cz-toaster');
    if (list) return list;
  }
  return null;
}

/** What `cz:toast-action` carries to the button that raised a toast, when that toast's action is pressed. */
export interface ToastActionDetail {
  /** The action's words, from `data-toast-action`. */
  readonly action: string;
  /** The toast's message, from `data-toast`. */
  readonly message: string;
}

/**
 * Wires this component for `enhance()`: every `.cz-toaster` gets its stack, and a button with `data-toast="words"`
 * raises those words as a toast in its toaster when pressed, with an action button from `data-toast-action`. Pressing
 * the action fires `cz:toast-action` on the button, with a `ToastActionDetail`.
 */
export const behavior: readonly Behavior[] = [
  { selector: '.cz-toaster', attach: (list) => toaster(list).destroy },
  {
    selector: '[data-toast]',
    attach: (button): Disposer => {
      const controller = new AbortController();
      button.addEventListener(
        'click',
        () => {
          const list = toasterFor(button);
          if (!list) return;
          const message = button.dataset.toast ?? '';
          const action = button.dataset.toastAction;
          const onAction = (): void => {
            if (action) emit<ToastActionDetail>(button, 'cz:toast-action', { action, message });
          };
          toaster(list).add(message, action ? { action, onAction } : {});
        },
        { signal: controller.signal },
      );
      return () => controller.abort();
    },
  },
];
