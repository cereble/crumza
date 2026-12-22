/** Undoes a setup: removes its listeners, observers, timers and elements. */
export type Disposer = () => void;

/** False on the server. Nothing here touches `window` or `document` until it is called in a browser. */
export const inBrowser: boolean = typeof window !== 'undefined' && typeof document !== 'undefined';

let reducedMotion: MediaQueryList | undefined;

/**
 * True when motion should land at once: the system asks for less motion, or `data-motion="reduce"` is set on the
 * page or, when `element` is given, on any of its ancestors.
 */
export function calm(element?: Element | null): boolean {
  if (!inBrowser) return true;
  reducedMotion ??= window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reducedMotion.matches) return true;
  return (element ?? document.documentElement).closest('[data-motion="reduce"]') !== null;
}

/**
 * The language of the page around `element`, for Intl: its nearest `lang`, when that is a language tag Intl accepts.
 * Otherwise undefined, which leaves the choice to the browser; a mistyped `lang` never throws.
 */
export function localeOf(element: Element): string | undefined {
  const lang = element.closest('[lang]')?.getAttribute('lang')?.trim();
  if (!lang) return undefined;
  try {
    return Intl.getCanonicalLocales(lang)[0];
  } catch {
    return undefined;
  }
}

let keyboard = false;
let finger = false;
let touched = Number.NEGATIVE_INFINITY;
let tracking = false;
// Where in the window the pointer was last seen, and the moves that came without it going anywhere. Its place on the
// screen would not do: some browsers on Linux do not tell it.
let seen = '';
const resting = new WeakSet<Event>();

/** How long what a finger does (focus from a tap) is still the finger's, in milliseconds. */
const TAP_WINDOW = 500;

/**
 * Starts tracking whether the last input was a key, a finger or another pointer. Safe to call many times. It also
 * keeps one touch listener on the page that does nothing, because iOS Safari shows `:active` only where one waits.
 */
export function trackInput(): void {
  if (tracking || !inBrowser) return;
  tracking = true;
  const options: AddEventListenerOptions = { capture: true, passive: true };
  const pointer = (event: PointerEvent): void => {
    const at = `${event.clientX} ${event.clientY}`;
    if (event.type === 'pointermove' && at === seen) {
      resting.add(event);
      return;
    }
    seen = at;
    keyboard = false;
    finger = event.pointerType === 'touch';
    if (finger && event.type !== 'pointermove') touched = event.timeStamp;
  };
  window.addEventListener('keydown', () => (keyboard = true), options);
  window.addEventListener('pointerdown', pointer, options);
  window.addEventListener('pointerup', pointer, options);
  window.addEventListener('pointermove', pointer, options);
  document.addEventListener('touchstart', () => {}, options);
}

/**
 * True when a pointermove comes from a pointer that moved. Safari also sends one when the page scrolls or changes under
 * a pointer at rest: a list that took it would give up the row the keys are on for the one the mouse happens to lie on.
 */
export function pointerMoved(event: PointerEvent): boolean {
  trackInput();
  return !resting.has(event);
}

/** True when the last input was a key press. Keyboard-driven changes land at once instead of animating. */
export function byKeyboard(): boolean {
  trackInput();
  return keyboard;
}

/**
 * True while what happens comes from a finger, which never hovers: one pressed or lifted in the last half second, such
 * as the tap that moved focus. Focus a screen reader or a switch moves later is not the finger's.
 */
export function byTouch(): boolean {
  trackInput();
  return finger && !keyboard && performance.now() - touched < TAP_WINDOW;
}

let swallowing: Disposer | null = null;

/**
 * Swallows the one click a lifted finger may still send, after a press that held to drag or to read a tip rather
 * than to press. Some browsers send none, so it also stands down at the next press, or after a moment.
 */
export function swallowClick(): void {
  swallowing?.();
  const eat = (event: Event): void => {
    event.preventDefault();
    event.stopImmediatePropagation();
    done();
  };
  const timer = window.setTimeout(() => done(), 600);
  const done = (): void => {
    window.clearTimeout(timer);
    window.removeEventListener('click', eat, true);
    window.removeEventListener('pointerdown', done, true);
    if (swallowing === done) swallowing = null;
  };
  window.addEventListener('click', eat, true);
  window.addEventListener('pointerdown', done, true);
  swallowing = done;
}

/** Takes the pointer, where it is still down; a finger already lifted, or a made-up event, has nothing to take. */
export function capture(element: Element, pointerId: number): void {
  try {
    element.setPointerCapture(pointerId);
  } catch {}
}

export interface DragHold {
  /**
   * Watches one press. `start` runs when it may become a drag: at once for a mouse or a pen, and for a finger once it
   * has rested `delay` ms within `slop` px. A finger that moves sooner is scrolling, so `start` never runs for it. The
   * press ends when its pointer lifts or is taken back, which the hold sees first, whatever the page does with those
   * events; the function it returns ends it sooner.
   */
  press(event: PointerEvent, start: () => void): Disposer;
  destroy(): void;
}

/**
 * Drags in a list that scrolls. A quick swipe scrolls the list; a finger that rests first takes what it is on, and
 * from then until it lifts the list does not scroll under it. Set up once per list: the browser only lets a touch
 * listener that was there before the finger landed stop the scroll.
 */
export function dragHold(
  root: HTMLElement,
  options: { readonly delay?: number; readonly slop?: number } = {},
): DragHold {
  const { delay = 300, slop = 8 } = options;
  // The fingers that rested and hold something, each by its own pointer.
  const held = new Set<number>();
  const pending = new Set<Disposer>();
  const controller = new AbortController();
  const { signal } = controller;
  root.addEventListener(
    'touchmove',
    (event) => {
      if (held.size > 0 && event.cancelable) event.preventDefault();
    },
    { passive: false, signal },
  );
  // A finger that keeps resting would open the system's own menu over the drag.
  root.addEventListener(
    'contextmenu',
    (event) => {
      if (held.size > 0) event.preventDefault();
    },
    { signal },
  );
  return {
    press: (event, start) => {
      if (event.pointerType !== 'touch') {
        start();
        return () => {};
      }
      const id = event.pointerId;
      const from = { x: event.clientX, y: event.clientY };
      const timer = window.setTimeout(() => {
        held.add(id);
        start();
      }, delay);
      const away = (moved: PointerEvent): void => {
        if (moved.pointerId !== id) return;
        if (Math.hypot(moved.clientX - from.x, moved.clientY - from.y) > slop) window.clearTimeout(timer);
      };
      // Seen on the way down, before anything on the page can stop it.
      const lifted = (ended: PointerEvent): void => {
        if (ended.pointerId === id) done();
      };
      const done = (): void => {
        window.clearTimeout(timer);
        window.removeEventListener('pointermove', away, true);
        window.removeEventListener('pointerup', lifted, true);
        window.removeEventListener('pointercancel', lifted, true);
        pending.delete(done);
        held.delete(id);
      };
      window.addEventListener('pointermove', away, true);
      window.addEventListener('pointerup', lifted, true);
      window.addEventListener('pointercancel', lifted, true);
      pending.add(done);
      return done;
    },
    destroy: () => {
      controller.abort();
      for (const done of [...pending]) done();
    },
  };
}

export interface SlideHooks {
  /** A finger or a pointer has taken the slider. */
  readonly press?: () => void;
  /** It has let go. */
  readonly release?: () => void;
}

/** The thumb's width in the slider's styles: the value runs between its centres at either end of the track. */
const THUMB = 16;

/**
 * A range input moved through `wrap`, which carries `data-cz-slide` while this is wired, so its styles hand it the
 * pointer only then (on touch screens). It waits to see which way a finger goes: along the track it drags the value, up
 * or down it leaves the page to scroll and the value as it was, and a tap puts the value where it tapped. A mouse or a
 * pen drags at once. One pointer at a time moves it. Changes fire `input`, and `change` once it is let go, as the
 * input's own do, so a framework that follows the input hears them too. `wrap` carries `data-pressed` while it is held.
 */
export function slideRange(wrap: HTMLElement, input: HTMLInputElement, hooks: SlideHooks = {}): Disposer {
  const controller = new AbortController();
  const { signal } = controller;
  wrap.setAttribute('data-cz-slide', '');
  // The prototype's own setter, so a framework that watches the property still sees the change as the user's.
  const write = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
  const valueAt = (x: number): string => {
    const box = input.getBoundingClientRect();
    const min = Number(input.min || 0);
    const max = Number(input.max || 100);
    let ratio = Math.min(1, Math.max(0, (x - box.left - THUMB / 2) / Math.max(1, box.width - THUMB)));
    if (getComputedStyle(input).direction === 'rtl') ratio = 1 - ratio;
    const step = input.step === 'any' ? 0 : Number(input.step) || 1;
    const raw = min + ratio * (max - min);
    if (step <= 0) return String(Math.min(max, Math.max(min, raw)));
    // The last step that fits, which is the top when the range is not a whole number of steps.
    const steps = Math.min(Math.round((raw - min) / step), Math.floor((max - min) / step + 1e-9));
    return String(Number((min + Math.max(0, steps) * step).toFixed(10)));
  };
  const put = (x: number): void => {
    const next = valueAt(x);
    if (next === input.value) return;
    write?.call(input, next);
    input.dispatchEvent(new Event('input', { bubbles: true }));
  };
  let active: number | null = null;
  wrap.addEventListener(
    'pointerdown',
    (event) => {
      if (event.target !== wrap || event.button !== 0 || active !== null || input.matches(':disabled')) return;
      const id = event.pointerId;
      active = id;
      const from = input.value;
      const start = { x: event.clientX, y: event.clientY };
      let sliding = event.pointerType !== 'touch';
      let moved = false;
      wrap.dataset.pressed = '';
      hooks.press?.();
      if (sliding) {
        capture(wrap, id);
        input.focus({ preventScroll: true });
        put(event.clientX);
      }
      const move = (moving: PointerEvent): void => {
        if (moving.pointerId !== id) return;
        const dx = moving.clientX - start.x;
        const dy = moving.clientY - start.y;
        if (!sliding) {
          if (Math.hypot(dx, dy) < 6) return;
          moved = true;
          // Up or down is the page's: it scrolls, and the browser takes the finger back.
          if (Math.abs(dy) > Math.abs(dx)) return;
          sliding = true;
          input.focus({ preventScroll: true });
        }
        put(moving.clientX);
      };
      const end = (ended: PointerEvent): void => {
        if (ended.pointerId !== id) return;
        active = null;
        wrap.removeEventListener('pointermove', move);
        wrap.removeEventListener('pointerup', end);
        wrap.removeEventListener('pointercancel', end);
        delete wrap.dataset.pressed;
        if (ended.type === 'pointerup' && !sliding && !moved) {
          input.focus({ preventScroll: true });
          put(ended.clientX);
        }
        if (input.value !== from) input.dispatchEvent(new Event('change', { bubbles: true }));
        hooks.release?.();
      };
      wrap.addEventListener('pointermove', move, { signal });
      wrap.addEventListener('pointerup', end, { signal });
      wrap.addEventListener('pointercancel', end, { signal });
    },
    { signal },
  );
  return () => {
    controller.abort();
    wrap.removeAttribute('data-cz-slide');
    delete wrap.dataset.pressed;
  };
}

// Two copies of the kit on one page (two bundles, or a widget inside an app) each count from one, so each copy also
// carries a random tag of its own: their ids never meet, and an aria-controls never points into the other copy.
const copy = Math.random().toString(36).slice(2, 8).padEnd(6, '0');
let ids = 0;

/**
 * A document-unique id with a readable prefix, such as `cz-tip-k3x9q0-1`. It is unique to this copy of the kit, and
 * one already in the document, from the server or another script, is never handed out again.
 */
export function uniqueId(prefix: string): string {
  for (;;) {
    ids += 1;
    const id = `${prefix}-${copy}-${ids}`;
    if (typeof document === 'undefined' || !document.getElementById(id)) return id;
  }
}
