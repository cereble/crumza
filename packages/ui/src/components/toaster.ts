import { capture } from '../lib/motion/env.ts';
import { SPRING, Spring, Throw } from '../lib/motion/spring.ts';

export interface ToasterOptions {
  /** Toasts drawn in the tucked stack; older ones fade out behind. */
  readonly visible?: number;
  /** Time on screen in milliseconds. */
  readonly duration?: number;
  /** Space between toasts when the stack fans out. */
  readonly gap?: number;
  /** What screen readers call the list, unless it has its own label. Default: "Notifications". */
  readonly label?: string;
}

export interface ToastOptions {
  /** Label of a single action button. */
  readonly action?: string;
  readonly onAction?: () => void;
  /** Overrides the toaster's duration for this toast. */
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
  remaining: number;
  started: number;
  timer: number;
  /** True while its time is not running, so pausing twice (hover, then a hidden tab) takes it off only once. */
  paused: boolean;
}

/** The modal dialog on top, if any: everything outside it is inert, so toasts must live inside it. */
const topModal = (): HTMLDialogElement | undefined =>
  [...document.querySelectorAll('dialog')].filter((dialog) => dialog.matches(':modal')).at(-1);

/**
 * A toast stack in `list` (an `ol`): new toasts rise from below, older ones tuck behind with a sliver showing,
 * the stack fans out while hovered or focused, or on a touch screen once tapped, and a toast swipes away toward the
 * inline end, thrown at the speed of the hand. Timers pause while the stack is open or the page is hidden. Toasts are
 * announced politely, or at once when `urgent`. While a modal dialog is open the stack moves into it, so its actions
 * stay usable.
 */
export function toaster(list: HTMLElement, options: ToasterOptions = {}): Toaster {
  const { visible = 3, duration = 4000, gap = 8 } = options;
  const entries: Entry[] = [];
  let hovered = false;
  let focused = false;
  // A finger never hovers: a tap on the stack fans it out, and a press anywhere else tucks it back.
  let tapped = false;
  const open = (): boolean => hovered || focused || tapped;
  if (!list.hasAttribute('aria-live')) list.setAttribute('aria-live', 'polite');
  if (!list.hasAttribute('aria-label') && !list.hasAttribute('aria-labelledby')) {
    list.setAttribute('aria-label', options.label ?? 'Notifications');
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
    list.style.height = `${fanned ? Math.max(0, offset - gap) : Math.max(0, tucked)}px`;
  };

  const start = (entry: Entry): void => {
    window.clearTimeout(entry.timer);
    if (open() || document.hidden) return;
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
    window.setTimeout(() => entry.element.remove(), 320);
    // A stack a finger fanned out tucks back once there is nothing left to fan, so the next toast keeps its time.
    if (tapped && entries.length < 2) {
      tapped = false;
      fan();
    }
    layout();
  };
  const fan = (): void => {
    const was = list.hasAttribute('data-open');
    list.toggleAttribute('data-open', open());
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

  // While a modal dialog is open, the stack lives inside it and goes home when the dialog closes.
  const home = { parent: list.parentNode, next: list.nextSibling };
  let host: HTMLDialogElement | null = null;
  const goHome = (): void => {
    host = null;
    if (!home.parent || list.parentNode === home.parent) return;
    // The node it sat before may have gone in the meantime; then it goes at the end.
    home.parent.insertBefore(list, home.next?.parentNode === home.parent ? home.next : null);
  };
  const follow = (): void => {
    const modal = topModal() ?? null;
    if (modal === host) return;
    host?.removeEventListener('close', goHome);
    if (!modal) {
      goHome();
      return;
    }
    host = modal;
    modal.append(list);
    modal.addEventListener('close', goHome, { once: true });
  };

  const controller = new AbortController();
  const { signal } = controller;

  const swipe = (entry: Entry): void => {
    const { element } = entry;
    // Positive distance points toward dismissal: right, or left on a right-to-left page.
    let sign = 1;
    let startX = 0;
    let dragging = false;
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
        if (event.target instanceof Element && event.target.closest('button')) return;
        dragging = true;
        sign = getComputedStyle(element).direction === 'rtl' ? -1 : 1;
        // Caught on its way back, it stays where it is under the hand.
        startX = event.clientX - Math.max(0, dx.value * sign) * sign;
        flight.clear();
        flight.add(dx.value, event.timeStamp);
        dx.stop();
        capture(element, event.pointerId);
        element.dataset.dragging = '';
      },
      { signal },
    );
    element.addEventListener(
      'pointermove',
      (event) => {
        if (!dragging) return;
        const distance = (event.clientX - startX) * sign;
        // The wrong way the toast resists, so a mistaken drag feels heavy, and is thrown only as fast as it moved.
        dx.jump((distance > 0 ? distance : distance * 0.2) * sign);
        flight.add(dx.value, event.timeStamp);
      },
      { signal },
    );
    const release = (event: PointerEvent): void => {
      if (!dragging) return;
      dragging = false;
      delete element.dataset.dragging;
      element.dataset.thrown = '';
      dx.velocity = flight.velocity(event.timeStamp);
      const out = dx.value * sign > element.offsetWidth * 0.4 || dx.velocity * sign > 500;
      dx.to(out ? (element.offsetWidth + 40) * sign : 0, SPRING.smooth);
      // Under reduced motion it lands at once.
      if (dx.resting) delete element.dataset.thrown;
      if (out) dismiss(entry, true);
    };
    element.addEventListener('pointerup', release, { signal });
    element.addEventListener('pointercancel', release, { signal });
  };

  const add = (message: string, toastOptions: ToastOptions = {}): Toast => {
    follow();
    const element = document.createElement('li');
    element.className = 'cz-toast';
    if (toastOptions.urgent) element.setAttribute('role', 'alert');
    const text = document.createElement('span');
    text.className = 'cz-toast-text';
    text.textContent = message;
    element.append(text);
    const entry: Entry = {
      element,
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

  return {
    add,
    destroy: () => {
      controller.abort();
      host?.removeEventListener('close', goHome);
      goHome();
      for (const entry of entries.splice(0)) {
        window.clearTimeout(entry.timer);
        entry.element.remove();
      }
      list.style.removeProperty('height');
    },
  };
}
