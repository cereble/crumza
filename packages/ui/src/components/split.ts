import { closest, emit, rtl } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import { type Disposer, uniqueId } from '../lib/motion/env.ts';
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

/**
 * A split view. Each `.cz-split-handle` resizes the `.cz-pane[data-size]` beside it (pixels; `data-min`,
 * `data-max`, `data-collapsible`). Dragging past a limit stretches like rubber and springs back on release; past
 * half its minimum a collapsible pane snaps shut, and pulling it back out opens it again. On the handle the arrows
 * move 8 px (Shift 40), Home and End go to the limits and Enter opens or shuts; a double-click restores the first
 * size. A button anywhere with `data-cz-pane-toggle="pane-id"` opens and shuts that pane. Sizes are kept per
 * `data-persist` key. Settling fires `cz:resize` on the pane with a `ResizeDetail`.
 */
export function split(root: HTMLElement): Disposer {
  const vertical = root.dataset.orientation === 'vertical';
  const key = root.dataset.persist ? `cz-split:${root.dataset.persist}` : null;
  let saved: Record<string, { size: number; collapsed: boolean }> = {};
  try {
    saved = key ? JSON.parse(localStorage.getItem(key) ?? '{}') : {};
  } catch {
    saved = {};
  }
  const controller = new AbortController();
  const { signal } = controller;
  const all: Sized[] = [];

  const apply = (s: Sized, size: number): void => {
    s.pane.style.setProperty('--cz-pane-size', `${Math.max(0, size)}px`);
    s.handle.setAttribute('aria-valuenow', String(Math.round(s.collapsed ? 0 : size)));
  };
  const room = (): number => (vertical ? root.clientHeight : root.clientWidth);
  const maxOf = (s: Sized): number => Math.max(s.min, Math.min(s.maxAttr, room() - 160));
  const save = (): void => {
    if (!key) return;
    const state = Object.fromEntries(all.map((s) => [s.pane.id, { size: s.size, collapsed: s.collapsed }]));
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch {}
  };
  const settle = (s: Sized): void => {
    void s.spring.settled().then(() => {
      if (s.spring.resting) delete s.pane.dataset.moving;
    });
    save();
    for (const toggle of togglesOf(s)) toggle.setAttribute('aria-expanded', String(!s.collapsed));
    const detail: ResizeDetail = { pane: s.pane, size: s.collapsed ? 0 : s.size, collapsed: s.collapsed };
    emit(s.pane, 'cz:resize', detail);
  };
  const shut = (s: Sized, collapsed: boolean): void => {
    // A pane coming back marks itself opening for a moment, so what is inside can arrive in turn.
    if (s.collapsed && !collapsed) {
      s.pane.dataset.opening = '';
      window.setTimeout(() => delete s.pane.dataset.opening, 600);
    }
    s.collapsed = collapsed;
    s.pane.toggleAttribute('data-collapsed', collapsed);
    s.pane.toggleAttribute('inert', collapsed);
  };
  /** Opens or shuts a pane on a spring. */
  const toggle = (s: Sized, collapse = !s.collapsed): void => {
    if (collapse && !s.collapsible) return;
    s.pane.dataset.moving = '';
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
    if (!pane.id) pane.id = uniqueId('cz-pane');
    const initial = Number(pane.dataset.size) || 240;
    const memory = saved[pane.id];
    const s: Sized = {
      pane,
      handle,
      after: pane === next,
      initial,
      min: Number(pane.dataset.min) || Math.min(initial, 120),
      maxAttr: Number(pane.dataset.max) || Number.POSITIVE_INFINITY,
      collapsible: pane.hasAttribute('data-collapsible'),
      spring: new Spring(0, { config: SPRING.smooth, onUpdate: (value) => apply(s, value) }),
      size: memory?.size ?? initial,
      collapsed: false,
    };
    all.push(s);
    handle.setAttribute('role', 'separator');
    handle.setAttribute('aria-orientation', vertical ? 'horizontal' : 'vertical');
    handle.setAttribute('aria-controls', pane.id);
    handle.setAttribute('aria-valuemin', String(s.min));
    if (Number.isFinite(s.maxAttr)) handle.setAttribute('aria-valuemax', String(s.maxAttr));
    if (!handle.hasAttribute('tabindex')) handle.tabIndex = 0;
    if (!handle.hasAttribute('aria-label')) handle.setAttribute('aria-label', 'Resize');
    shut(s, Boolean(memory?.collapsed) && s.collapsible);
    s.spring.jump(s.collapsed ? 0 : s.size);
    for (const toggleButton of togglesOf(s)) {
      toggleButton.setAttribute('aria-controls', pane.id);
      toggleButton.setAttribute('aria-expanded', String(!s.collapsed));
    }

    // Dragging. The size follows the pointer on a stiff spring, so it has a little weight without lagging.
    handle.addEventListener(
      'pointerdown',
      (event) => {
        if (event.button !== 0) return;
        event.preventDefault();
        handle.setPointerCapture(event.pointerId);
        handle.focus({ preventScroll: true });
        const start = vertical ? event.clientY : event.clientX;
        const sign = (s.after ? -1 : 1) * (!vertical && rtl(root) ? -1 : 1);
        const from = s.spring.value;
        const max = maxOf(s);
        let collapse = s.collapsed;
        let size = s.size;
        handle.dataset.dragging = '';
        root.dataset.resizing = '';
        pane.dataset.moving = '';
        const move = (moved: PointerEvent): void => {
          const raw = from + ((vertical ? moved.clientY : moved.clientX) - start) * sign;
          collapse = s.collapsible && raw < s.min / 2;
          size = raw > max ? max + rubber(raw - max) : raw >= s.min ? raw : collapse ? 0 : s.min - rubber(s.min - raw);
          shut(s, collapse);
          s.spring.to(size, SPRING.lead);
        };
        const end = (): void => {
          handle.removeEventListener('pointermove', move);
          handle.removeEventListener('pointerup', end);
          handle.removeEventListener('pointercancel', end);
          delete handle.dataset.dragging;
          delete root.dataset.resizing;
          if (!collapse) s.size = clamp(size, s.min, max);
          shut(s, collapse);
          s.spring.to(collapse ? 0 : s.size, SPRING.smooth);
          settle(s);
        };
        handle.addEventListener('pointermove', move);
        handle.addEventListener('pointerup', end);
        handle.addEventListener('pointercancel', end);
      },
      { signal },
    );
    handle.addEventListener(
      'dblclick',
      () => {
        s.size = s.initial;
        s.pane.dataset.moving = '';
        shut(s, false);
        s.spring.to(s.size, SPRING.smooth);
        settle(s);
      },
      { signal },
    );
    handle.addEventListener(
      'keydown',
      (event) => {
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
        s.pane.dataset.moving = '';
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
    controller.abort();
    for (const s of all) s.spring.stop();
  };
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior = { selector: '.cz-split', attach: split };
