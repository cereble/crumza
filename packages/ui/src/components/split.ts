import { closest, emit, label, rtl, track } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import { capture, type Disposer, uniqueId } from '../lib/motion/env.ts';
import { SPRING, Spring } from '../lib/motion/spring.ts';

/** What `cz:resize` carries when a pane settles at a new size or opens or shuts. */
export interface ResizeDetail {
  readonly pane: HTMLElement;
  readonly size: number;
  readonly collapsed: boolean;
}

/** What a `cz:pane` event asks for: open or shut the pane with this id, or toggle it. */
export interface PaneRequest {
  readonly id: string;
  readonly collapsed?: boolean;
}

interface Sized {
  readonly pane: HTMLElement;
  readonly handle: HTMLElement;
  /** The pane comes after its handle, so dragging toward it makes it smaller. */
  readonly after: boolean;
  readonly initial: number;
  readonly min: number;
  readonly maxAttr: number;
  readonly collapsible: boolean;
  readonly spring: Spring;
  size: number;
  collapsed: boolean;
}

/** How far past a limit a pane may be pulled: it gives less the further it goes, and never more than this. */
const GIVE = 28;
const rubber = (over: number): number => GIVE * (1 - Math.exp(-over / (GIVE * 2.5)));
const clamp = (value: number, low: number, high: number): number => Math.min(high, Math.max(low, value));

/** What a pane always leaves for the others, in pixels. */
const REST = 160;

/** A size from the markup, 0 included, or `fallback` where there is none. */
const given = (text: string | undefined, fallback: number): number => {
  const size = text?.trim() ? Number(text) : Number.NaN;
  return Number.isNaN(size) ? fallback : size;
};

/** What `data-persist` keeps of each pane, by id; whatever else the storage holds is read as nothing kept. */
interface Kept {
  readonly size?: unknown;
  readonly collapsed?: unknown;
}
function keptUnder(key: string | null): Record<string, Kept | undefined> {
  try {
    return (key && JSON.parse(localStorage.getItem(key) ?? '{}')) || {};
  } catch {
    return {};
  }
}

/**
 * A split view. Each `.cz-split-handle` resizes the `.cz-pane[data-size]` beside it (pixels; `data-min`,
 * `data-max`, `data-collapsible`). Dragging past a limit stretches like rubber and springs back on release; past
 * half its minimum a collapsible pane snaps shut, and pulling it back out opens it again. On the handle the arrows
 * move it 8 px the way they point (Shift 40), mirrored on a right-to-left page; Home and End go to the limits and
 * Enter opens or shuts; a double-click restores the first size. A button anywhere with `data-cz-pane-toggle="pane-id"`
 * opens and shuts that pane. Sizes are kept per `data-persist` key. Settling fires `cz:resize` on the pane with a
 * `ResizeDetail`. A handle is named by its own `aria-label`, or else by the split's `data-label-resize`. The disposer
 * puts back every attribute and size the split wrote, and ends a drag in progress.
 */
export function split(root: HTMLElement): Disposer {
  const vertical = root.dataset.orientation === 'vertical';
  const key = root.dataset.persist ? `cz-split:${root.dataset.persist}` : null;
  const kept = keptUnder(key);
  const controller = new AbortController();
  const { signal } = controller;
  const t = track(signal);
  const all: Sized[] = [];
  const timers = new Set<number>();

  const apply = (s: Sized, size: number): void => {
    t.style(s.pane, '--cz-pane-size', `${Math.max(0, size)}px`);
    t.attr(s.handle, 'aria-valuenow', String(Math.round(s.collapsed ? 0 : size)));
  };
  const room = (): number => (vertical ? root.clientHeight : root.clientWidth);
  // A split that is not showing has no room to go by, so only the markup's own limit holds.
  const maxOf = (s: Sized): number => {
    const space = room();
    return space > 0 ? Math.max(s.min, Math.min(s.maxAttr, space - REST)) : s.maxAttr;
  };
  const limits = (s: Sized): void => {
    const max = maxOf(s);
    t.attr(s.handle, 'aria-valuemin', String(s.min));
    t.attr(s.handle, 'aria-valuemax', Number.isFinite(max) ? String(Math.round(max)) : null);
  };
  const save = (): void => {
    if (!key) return;
    const state = Object.fromEntries(all.map((s) => [s.pane.id, { size: s.size, collapsed: s.collapsed }]));
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch {}
  };
  const settle = (s: Sized): void => {
    void s.spring.settled().then(() => {
      if (s.spring.resting) t.attr(s.pane, 'data-moving', null);
    });
    save();
    limits(s);
    for (const toggle of togglesOf(s)) t.attr(toggle, 'aria-expanded', String(!s.collapsed));
    const detail: ResizeDetail = { pane: s.pane, size: s.collapsed ? 0 : s.size, collapsed: s.collapsed };
    emit(s.pane, 'cz:resize', detail);
  };
  const shut = (s: Sized, collapsed: boolean): void => {
    // A pane coming back marks itself opening for a moment, so what is inside can arrive in turn.
    if (s.collapsed && !collapsed) {
      t.attr(s.pane, 'data-opening', '');
      const timer = window.setTimeout(() => {
        timers.delete(timer);
        t.attr(s.pane, 'data-opening', null);
      }, 600);
      timers.add(timer);
    }
    s.collapsed = collapsed;
    t.attr(s.pane, 'data-collapsed', collapsed ? '' : null);
    t.attr(s.pane, 'inert', collapsed ? '' : null);
  };
  /** Opens or shuts a pane on a spring. */
  const toggle = (s: Sized, collapse = !s.collapsed): void => {
    if (collapse && !s.collapsible) return;
    t.attr(s.pane, 'data-moving', '');
    shut(s, collapse);
    s.spring.to(collapse ? 0 : s.size, SPRING.smooth);
    settle(s);
  };
  const togglesOf = (s: Sized): HTMLElement[] => [
    ...document.querySelectorAll<HTMLElement>(`[data-cz-pane-toggle="${CSS.escape(s.pane.id)}"]`),
  ];

  for (const handle of root.querySelectorAll<HTMLElement>(':scope > .cz-split-handle')) {
    const before = handle.previousElementSibling;
    const next = handle.nextElementSibling;
    const pane =
      before instanceof HTMLElement && before.matches('.cz-pane[data-size]')
        ? before
        : next instanceof HTMLElement && next.matches('.cz-pane[data-size]')
          ? next
          : null;
    if (!pane) continue;
    if (!pane.id) t.attr(pane, 'id', uniqueId('cz-pane'));
    const initial = given(pane.dataset.size, 240);
    const memory = kept[pane.id];
    const s: Sized = {
      pane,
      handle,
      after: pane === next,
      initial,
      min: given(pane.dataset.min, Math.min(initial, 120)),
      maxAttr: given(pane.dataset.max, Number.POSITIVE_INFINITY),
      collapsible: pane.hasAttribute('data-collapsible'),
      spring: new Spring(0, { config: SPRING.smooth, onUpdate: (value) => apply(s, value) }),
      size: initial,
      collapsed: false,
    };
    // A kept size may come from a larger window, or from before the limits changed.
    if (typeof memory?.size === 'number') s.size = clamp(memory.size, s.min, maxOf(s));
    all.push(s);
    t.attr(handle, 'role', 'separator');
    t.attr(handle, 'aria-orientation', vertical ? 'horizontal' : 'vertical');
    t.attr(handle, 'aria-controls', pane.id);
    limits(s);
    if (!handle.hasAttribute('tabindex')) t.attr(handle, 'tabindex', '0');
    if (!handle.hasAttribute('aria-label') && !handle.hasAttribute('aria-labelledby')) {
      const words = label(root, 'resize');
      if (words) t.attr(handle, 'aria-label', words);
    }
    shut(s, Boolean(memory?.collapsed) && s.collapsible);
    s.spring.jump(s.collapsed ? 0 : s.size);
    for (const toggleButton of togglesOf(s)) {
      t.attr(toggleButton, 'aria-controls', pane.id);
      t.attr(toggleButton, 'aria-expanded', String(!s.collapsed));
    }

    // Dragging. The size follows the pointer on a stiff spring, so it has a little weight without lagging. The drag
    // ends when the pointer lifts, the page takes it back, the handle loses it, or the split is undone.
    handle.addEventListener(
      'pointerdown',
      (event) => {
        if (event.button !== 0) return;
        event.preventDefault();
        capture(handle, event.pointerId);
        handle.focus({ preventScroll: true });
        const id = event.pointerId;
        const start = vertical ? event.clientY : event.clientX;
        const sign = (s.after ? -1 : 1) * (!vertical && rtl(root) ? -1 : 1);
        const max = maxOf(s);
        // In a window made smaller since, the pane may stand past what it may take now.
        const from = Math.min(s.spring.value, max);
        let collapse = s.collapsed;
        let size = s.size;
        t.attr(handle, 'data-dragging', '');
        t.attr(root, 'data-resizing', '');
        t.attr(pane, 'data-moving', '');
        const move = (moved: PointerEvent): void => {
          if (moved.pointerId !== id) return;
          const raw = from + ((vertical ? moved.clientY : moved.clientX) - start) * sign;
          collapse = s.collapsible && raw < s.min / 2;
          size = raw > max ? max + rubber(raw - max) : raw >= s.min ? raw : collapse ? 0 : s.min - rubber(s.min - raw);
          shut(s, collapse);
          s.spring.to(size, SPRING.lead);
        };
        const end = (ended: PointerEvent): void => {
          if (ended.pointerId !== id) return;
          handle.removeEventListener('pointermove', move);
          handle.removeEventListener('pointerup', end);
          handle.removeEventListener('pointercancel', end);
          handle.removeEventListener('lostpointercapture', end);
          t.attr(handle, 'data-dragging', null);
          t.attr(root, 'data-resizing', null);
          if (!collapse) s.size = clamp(size, s.min, max);
          shut(s, collapse);
          s.spring.to(collapse ? 0 : s.size, SPRING.smooth);
          settle(s);
        };
        handle.addEventListener('pointermove', move, { signal });
        handle.addEventListener('pointerup', end, { signal });
        handle.addEventListener('pointercancel', end, { signal });
        handle.addEventListener('lostpointercapture', end, { signal });
      },
      { signal },
    );
    handle.addEventListener(
      'dblclick',
      () => {
        s.size = s.initial;
        t.attr(s.pane, 'data-moving', '');
        shut(s, false);
        s.spring.to(s.size, SPRING.smooth);
        settle(s);
      },
      { signal },
    );
    handle.addEventListener(
      'keydown',
      (event) => {
        // With these the keys are the browser's, such as Alt and an arrow to go back a page.
        if (event.altKey || event.ctrlKey || event.metaKey) return;
        // The arrows move the handle the way they point, so on a right-to-left page, where the panes run from the
        // right, left and right swap what they do to the pane.
        const grow = vertical ? 'ArrowDown' : rtl(root) ? 'ArrowLeft' : 'ArrowRight';
        const shrink = vertical ? 'ArrowUp' : rtl(root) ? 'ArrowRight' : 'ArrowLeft';
        const step = event.shiftKey ? 40 : 8;
        const direction = event.key === grow ? 1 : event.key === shrink ? -1 : 0;
        let target: number | null = null;
        if (direction !== 0) target = s.spring.target + direction * step * (s.after ? -1 : 1);
        else if (event.key === 'Home') target = s.min;
        else if (event.key === 'End') target = maxOf(s);
        else if (event.key === 'Enter') {
          event.preventDefault();
          toggle(s);
          return;
        }
        if (target === null) return;
        event.preventDefault();
        s.size = clamp(target, s.min, maxOf(s));
        t.attr(s.pane, 'data-moving', '');
        shut(s, false);
        s.spring.to(s.size, SPRING.snappy);
        settle(s);
      },
      { signal },
    );
  }

  document.addEventListener(
    'click',
    (event) => {
      const button = closest(event.target, '[data-cz-pane-toggle]');
      const s = all.find((sized) => sized.pane.id === button?.dataset.czPaneToggle);
      if (s) toggle(s);
    },
    { signal },
  );
  // Anything can open or shut a pane by id: dispatch cz:pane with { id, collapsed } (collapsed left out toggles).
  document.addEventListener(
    'cz:pane',
    (event) => {
      const { id, collapsed } = (event as CustomEvent<PaneRequest>).detail ?? {};
      const s = all.find((sized) => sized.pane.id === id);
      if (s && collapsed !== s.collapsed) toggle(s, collapsed ?? !s.collapsed);
    },
    { signal },
  );

  return () => {
    for (const timer of timers) window.clearTimeout(timer);
    timers.clear();
    for (const s of all) s.spring.stop();
    controller.abort();
  };
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior = { selector: '.cz-split', attach: split };
