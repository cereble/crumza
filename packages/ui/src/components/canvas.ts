import { announce } from '../lib/announce.ts';
import { closest, emit, label, openerOf, rtl, track } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import { composing } from '../lib/keys.ts';
import { roll } from '../lib/motion/effects.ts';
import { byKeyboard, calm, capture, type Disposer, localeOf, uniqueId } from '../lib/motion/env.ts';
import { type Edges, edgePlate } from '../lib/motion/plate.ts';
import { SPRING, Spring } from '../lib/motion/spring.ts';
import { rove } from '../lib/roving.ts';

/** What `cz:zoom` carries after the view changes: the zoom and the world's offset in the canvas. */
export interface CanvasZoomDetail {
  readonly zoom: number;
  readonly x: number;
  readonly y: number;
}
/** What `cz:select` carries: the selected objects. */
export interface CanvasSelectDetail {
  readonly items: readonly HTMLElement[];
}
/** What `cz:move`, `cz:resize` and `cz:delete` carry: the objects that changed, at their new places. */
export interface CanvasChangeDetail {
  readonly items: readonly HTMLElement[];
}
/** What a `cz:zoom-to` event asks for: a zoom, a step in or out, fitting everything, or fitting the selection. */
export type ZoomRequest = number | 'in' | 'out' | 'fit' | 'selection';

interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

const SELECTABLE = '[data-cz-select]';
const MIN = 0.05;
const MAX = 16;
const HANDLES = ['nw', 'n', 'ne', 'e', 'se', 's', 'sw', 'w'] as const;
const STEPS = [0.1, 0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 8, 16];
/** What takes its own keys inside an object: Space and Enter there are its own, not the canvas's. */
const INTERACTIVE = 'input, textarea, select, button, a[href], [contenteditable]:not([contenteditable="false"])';

const clampZoom = (zoom: number): number => Math.min(MAX, Math.max(MIN, zoom));
/** Writes numbers in the language around `element`, with its digits; made again when that language changes. */
const numbersOf = (element: Element, options: Intl.NumberFormatOptions): ((value: number) => string) => {
  let made: { readonly locale: string | undefined; readonly format: Intl.NumberFormat } | null = null;
  return (value) => {
    const locale = localeOf(element);
    if (made?.locale !== locale || !made) made = { locale, format: new Intl.NumberFormat(locale, options) };
    return made.format.format(value);
  };
};
const union = (boxes: readonly Box[]): Box | null => {
  if (boxes.length === 0) return null;
  const x = Math.min(...boxes.map((b) => b.x));
  const y = Math.min(...boxes.map((b) => b.y));
  const r = Math.max(...boxes.map((b) => b.x + b.w));
  const b = Math.max(...boxes.map((box) => box.y + box.h));
  return { x, y, w: r - x, h: b - y };
};

/**
 * A canvas (`.cz-canvas` holding a `.cz-canvas-world` of absolutely placed `[data-cz-select]` objects, sized and
 * placed in world pixels with left, top, width and height). Trackpad scrolling, the wheel, the space bar held while
 * the canvas has focus, or the middle button pan, and a throw coasts; Ctrl or Cmd with the wheel, or a pinch, zooms
 * about the pointer. A click selects (Shift adds), a drag moves the selection and snaps it to the other objects' edges
 * and centres, handles resize one object (Shift keeps its shape), and a drag on empty space selects with a marquee.
 *
 * From the keys, the canvas is a list of its objects with one Tab stop: Tab and Shift+Tab go from object to object
 * and leave the canvas past either end, Home and End go to the first and last, and a plate shows which object the
 * keys are on. Enter or Space selects it (Shift adds or takes it away), arrows nudge the selection (Shift ten, and
 * with nothing selected they move from object to object), Alt with the arrows resizes it, Delete fires `cz:delete`
 * (cancel it to keep them), Escape clears, Cmd 0 shows actual size, Cmd 1 fits everything, Cmd 2 the selection, Cmd +
 * and − step. Locked objects (`data-locked` on them or around them) are read out but never selected or changed;
 * hidden ones (`data-hidden`) are skipped.
 *
 * It is a multi-select listbox whose options are the objects, flattened in reading order with `aria-owns`; name the
 * canvas with `aria-label` and each object with its own. Each move, resize, selection and delete is said politely in
 * the words of the canvas's `data-label-*` attributes. Fires `cz:select`, `cz:move`, `cz:resize`, `cz:delete` and
 * `cz:zoom`; listens for `cz:zoom-to` with a `ZoomRequest` and `cz:select-items` with objects.
 */
export function canvas(root: HTMLElement): Disposer {
  const world = root.querySelector<HTMLElement>('.cz-canvas-world');
  if (!world) return () => {};
  const controller = new AbortController();
  const { signal } = controller;
  const t = track(signal);
  if (!root.hasAttribute('tabindex')) t.attr(root, 'tabindex', '0');
  if (!root.hasAttribute('role')) t.attr(root, 'role', 'listbox');
  t.attr(root, 'aria-multiselectable', 'true');

  // Frames the canvas asked for, so the disposer can take back the ones still waiting.
  const frames = new Set<number>();
  const later = (run: () => void): number => {
    const id = requestAnimationFrame(() => {
      frames.delete(id);
      if (!signal.aborted) run();
    });
    frames.add(id);
    return id;
  };

  // The view: where the world sits and how large. Animated changes run on springs; direct ones jump them.
  let painted = false;
  const view = { x: 0, y: 0, z: 1 };
  let told = false;
  const tell = (): void => {
    if (told) return;
    told = true;
    later(() => {
      told = false;
      const detail: CanvasZoomDetail = { zoom: view.z, x: view.x, y: view.y };
      emit(root, 'cz:zoom', detail);
    });
  };
  const paint = (): void => {
    painted = false;
    t.style(world, 'transform', `translate(${view.x}px, ${view.y}px) scale(${view.z})`);
    t.style(root, '--cz-canvas-zoom', String(view.z));
    t.style(root, '--cz-canvas-x', `${view.x}px`);
    t.style(root, '--cz-canvas-y', `${view.y}px`);
    frame(true);
    tell();
  };
  const schedule = (): void => {
    if (painted || signal.aborted) return;
    painted = true;
    later(paint);
  };
  const axis = (key: 'x' | 'y' | 'z', value: number, precision = 0.01): Spring =>
    new Spring(value, {
      config: SPRING.smooth,
      precision,
      onUpdate: (v) => {
        view[key] = v;
        schedule();
      },
    });
  const springs = { x: axis('x', 0), y: axis('y', 0), z: axis('z', 1, 0.0005) };
  const set = (x: number, y: number, z: number, animate = false): void => {
    if (animate && !calm(root)) {
      springs.x.to(x);
      springs.y.to(y);
      springs.z.to(z);
    } else {
      springs.x.jump(x);
      springs.y.jump(y);
      springs.z.jump(z);
    }
  };
  /** Zooms to `z` keeping the world point under (px, py) where it is. */
  const zoomAt = (px: number, py: number, z: number, animate = false): void => {
    const next = clampZoom(z);
    const from = animate ? { x: springs.x.target, y: springs.y.target, z: springs.z.target } : view;
    const wx = (px - from.x) / from.z;
    const wy = (py - from.y) / from.z;
    set(px - wx * next, py - wy * next, next, animate);
  };

  /** An object's box in world pixels, however deep it sits. */
  const boxOf = (element: HTMLElement): Box => {
    let x = 0;
    let y = 0;
    for (let node: HTMLElement | null = element; node && node !== world; node = node.offsetParent as HTMLElement) {
      x += node.offsetLeft;
      y += node.offsetTop;
    }
    return { x, y, w: element.offsetWidth, h: element.offsetHeight };
  };
  const onScreen = (b: Box): Edges => ({
    l: view.x + b.x * view.z,
    t: view.y + b.y * view.z,
    r: view.x + (b.x + b.w) * view.z,
    b: view.y + (b.y + b.h) * view.z,
  });
  /** Every object that shows, in reading order: a frame, then what it holds, then the next. */
  const objects = (): HTMLElement[] =>
    [...world.querySelectorAll<HTMLElement>(SELECTABLE)].filter((item) => !item.closest('[data-hidden]'));
  const topObjects = (): HTMLElement[] => objects().filter((item) => item.parentElement?.closest(SELECTABLE) === null);
  const locked = (item: HTMLElement): boolean => item.closest('[data-locked]') !== null;
  /** Whether an object may be selected and changed: it is this canvas's, it shows, and nothing locks it. */
  const selectable = (item: HTMLElement): boolean =>
    world.contains(item) && item.matches(SELECTABLE) && !item.closest('[data-hidden]') && !locked(item);
  const fit = (boxes: readonly Box[], animate: boolean): void => {
    const all = union(boxes);
    if (!all || root.clientWidth === 0 || root.clientHeight === 0) return;
    const pad = 48;
    const z = clampZoom(Math.min((root.clientWidth - pad * 2) / all.w, (root.clientHeight - pad * 2) / all.h, 1));
    set((root.clientWidth - all.w * z) / 2 - all.x * z, (root.clientHeight - all.h * z) / 2 - all.y * z, z, animate);
  };

  // The selection box and its handles glide from object to object, on the plate the spreadsheet and find bar share.
  let selected: HTMLElement[] = [];
  const box = t.made(document.createElement('div'));
  box.className = 'cz-selection';
  box.setAttribute('aria-hidden', 'true');
  for (const h of HANDLES) {
    const handle = document.createElement('span');
    handle.className = 'cz-handle';
    handle.dataset.h = h;
    box.append(handle);
  }
  const size = document.createElement('span');
  size.className = 'cz-selection-size';
  box.append(size);
  root.append(box);
  const boxPlate = edgePlate(box);
  // Keyboard focus: a plate over the object the keys are on, shown while the keys drive the canvas.
  let active: HTMLElement | null = null;
  const ring = t.made(document.createElement('div'));
  ring.className = 'cz-canvas-focus';
  ring.setAttribute('aria-hidden', 'true');
  // Its translate is in canvas pixels from the physical left, on a right-to-left page as on any other.
  ring.style.left = '0';
  root.append(ring);
  const ringPlate = edgePlate(ring);
  const showRing = (on: boolean): void => {
    ring.toggleAttribute('data-shown', on && active !== null);
  };

  const whole = numbersOf(root, { maximumFractionDigits: 0 });
  /** Puts the selection box on the selection: at once while the view moves, gliding when the selection changes. */
  const frame = (instant = false): void => {
    if (active?.isConnected) {
      ringPlate.move(onScreen(boxOf(active)), { instant: true });
    } else ring.removeAttribute('data-shown');
    const all = union(selected.map(boxOf));
    if (!all) {
      delete box.dataset.shown;
      return;
    }
    const target = onScreen(all);
    boxPlate.move(target, { instant: instant || !('shown' in box.dataset) || calm(root) });
    size.textContent = `${whole(all.w)} × ${whole(all.h)}`;
    // On screen, an edge handle's 44 px target needs room between the two corner handles (9 px between them).
    box.toggleAttribute('data-narrow', target.r - target.l < 53);
    box.toggleAttribute('data-short', target.b - target.t < 53);
    box.dataset.shown = '';
    for (const handle of box.querySelectorAll<HTMLElement>('.cz-handle')) handle.hidden = selected.length !== 1;
  };

  // What is said: the canvas's own words, filled with the objects' names and where they are now.
  const nameOf = (item: HTMLElement): string => {
    const own = item.getAttribute('aria-label');
    if (own) return own;
    const ids = item.getAttribute('aria-labelledby');
    if (ids) {
      return ids
        .split(/\s+/)
        .map((id) => document.getElementById(id)?.textContent ?? '')
        .join(' ')
        .trim();
    }
    const title = item.querySelector(':scope > .cz-canvas-name');
    return (title ?? item).textContent?.replace(/\s+/g, ' ').trim() ?? '';
  };
  const namesOf = (items: readonly HTMLElement[]): string =>
    new Intl.ListFormat(localeOf(root), { type: 'conjunction' }).format(items.map(nameOf));
  /** Where the objects are: one object's own place and size, or the box around several in world pixels. */
  const placeOf = (items: readonly HTMLElement[]): Box => {
    const [one] = items;
    if (items.length === 1 && one)
      return { x: one.offsetLeft, y: one.offsetTop, w: one.offsetWidth, h: one.offsetHeight };
    return union(items.map(boxOf)) ?? { x: 0, y: 0, w: 0, h: 0 };
  };
  /** What the words of the canvas are filled with: the objects' names, how many, and where they are now. */
  const about = (items: readonly HTMLElement[]): Record<string, string | number> => {
    const where = placeOf(items);
    return {
      name: namesOf(items),
      count: items.length,
      x: Math.round(where.x),
      y: Math.round(where.y),
      w: Math.round(where.w),
      h: Math.round(where.h),
    };
  };
  let saying = 0;
  // Said a moment after the last change, so a held arrow key reads out where it stopped, not every pixel on the way.
  const say = (text: string): void => {
    window.clearTimeout(saying);
    if (!text) return;
    saying = window.setTimeout(() => {
      if (!signal.aborted) announce(text);
    }, 150);
  };
  /** Says what is selected now, or that nothing is. */
  const saySelection = (): void => {
    say(selected.length > 0 ? label(root, 'selected', about(selected)) : label(root, 'cleared'));
  };

  // The objects as the options of one list. Nested ones are owned by the canvas in reading order, since an option
  // inside an option reads as plain text.
  const marked = new Set<HTMLElement>();
  /** Selects the objects, those that may be, and returns whether that changed anything; only then is it told. */
  const select = (items: readonly HTMLElement[], instant = byKeyboard()): boolean => {
    const next = items.filter((item, i) => items.indexOf(item) === i && selectable(item));
    const changed = next.length !== selected.length || next.some((item, i) => item !== selected[i]);
    selected = next;
    for (const item of marked) {
      if (next.includes(item)) continue;
      marked.delete(item);
      t.attr(item, 'data-selected', null);
      t.attr(item, 'aria-selected', 'false');
    }
    for (const item of next) {
      marked.add(item);
      t.attr(item, 'data-selected', '');
      t.attr(item, 'aria-selected', 'true');
    }
    frame(instant);
    const detail: CanvasSelectDetail = { items: selected };
    if (changed) emit(root, 'cz:select', detail);
    return changed;
  };
  const activate = (item: HTMLElement | null): void => {
    active = item;
    t.attr(root, 'aria-activedescendant', item?.id || null);
    frame(true);
  };
  const sync = (): void => {
    const shown = objects();
    for (const item of world.querySelectorAll<HTMLElement>(SELECTABLE)) {
      t.attr(item, 'role', 'option');
      if (!item.id) t.attr(item, 'id', uniqueId('cz-object'));
      t.attr(item, 'aria-selected', String(selected.includes(item)));
      t.attr(item, 'aria-disabled', locked(item) ? 'true' : null);
    }
    t.attr(root, 'aria-owns', shown.map((item) => item.id).join(' ') || null);
    // An object locked, hidden or taken away while selected leaves the selection; one the keys were on, their place.
    if (selected.some((item) => !selectable(item))) select(selected, true);
    if (active && !shown.includes(active)) activate(null);
  };
  let syncing = false;
  const observer = new MutationObserver(() => {
    if (syncing) return;
    syncing = true;
    queueMicrotask(() => {
      syncing = false;
      if (!signal.aborted) sync();
    });
  });
  observer.observe(world, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['data-hidden', 'data-locked', 'data-cz-select', 'id'],
  });
  sync();

  /** Pans, at once, just enough to show an object the keys reached off screen. */
  const bring = (item: HTMLElement): void => {
    const at = onScreen(boxOf(item));
    const pad = 24;
    const shift = (start: number, end: number, room: number): number => {
      if (end - start > room - pad * 2 || start < pad) return pad - start;
      return end > room - pad ? room - pad - end : 0;
    };
    const dx = shift(at.l, at.r, root.clientWidth);
    const dy = shift(at.t, at.b, root.clientHeight);
    if (dx !== 0 || dy !== 0) set(springs.x.target + dx, springs.y.target + dy, springs.z.target);
  };
  const reach = (item: HTMLElement): void => {
    activate(item);
    bring(item);
    showRing(true);
  };
  /** Selects the object the keys are on, alone or, with Shift, added to the selection or taken out of it. */
  const choose = (add: boolean): void => {
    if (!active) return;
    if (locked(active)) {
      say(label(root, 'locked', about([active])));
      return;
    }
    const item = active;
    if (!add) select([item]);
    else select(selected.includes(item) ? selected.filter((one) => one !== item) : [...selected, item]);
    saySelection();
  };

  // Guides: lines that flash in where a moving selection lines up with another object.
  const guides: HTMLElement[] = [];
  const clearGuides = (): void => {
    for (const guide of guides.splice(0)) guide.remove();
  };
  const guide = (vertical: boolean, at: number, from: number, to: number): void => {
    const line = document.createElement('div');
    line.className = 'cz-guide';
    line.setAttribute('aria-hidden', 'true');
    Object.assign(
      line.style,
      vertical
        ? {
            left: `${view.x + at * view.z}px`,
            top: `${view.y + from * view.z}px`,
            width: '1px',
            height: `${(to - from) * view.z}px`,
          }
        : {
            top: `${view.y + at * view.z}px`,
            left: `${view.x + from * view.z}px`,
            height: '1px',
            width: `${(to - from) * view.z}px`,
          },
    );
    root.append(line);
    guides.push(line);
  };

  const local = (event: { clientX: number; clientY: number }): { x: number; y: number } => {
    const rect = root.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  };

  root.addEventListener(
    'wheel',
    (event) => {
      event.preventDefault();
      momentum = 0;
      if (event.ctrlKey || event.metaKey) {
        const at = local(event);
        zoomAt(at.x, at.y, view.z * Math.exp(-event.deltaY * (event.deltaMode === 1 ? 0.05 : 0.01)));
      } else set(view.x - event.deltaX, view.y - event.deltaY, view.z);
    },
    { passive: false, signal },
  );

  // A throw keeps the view coasting until friction stops it.
  let momentum = 0;
  const coast = (vx: number, vy: number): void => {
    if (calm(root) || Math.hypot(vx, vy) < 40) return;
    let last = performance.now();
    const id = ++momentum;
    const step = (now: number): void => {
      if (id !== momentum) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      vx *= Math.exp(-dt * 5);
      vy *= Math.exp(-dt * 5);
      set(view.x + vx * dt, view.y + vy * dt, view.z);
      if (Math.hypot(vx, vy) > 8) later(() => step(performance.now()));
    };
    later(() => step(performance.now()));
  };

  // The space bar, held while focus is in the canvas, pans; pressed and let go without a pan, it selects.
  let space = false;
  let spacePress: { add: boolean; panned: boolean } | null = null;
  const release = (): void => {
    space = false;
    spacePress = null;
    t.attr(root, 'data-space', null);
  };
  root.addEventListener(
    'keydown',
    (event) => {
      if (event.key !== ' ' || composing(event)) return;
      const target = event.target instanceof Element ? event.target : null;
      if (!target || (target !== root && target.closest(INTERACTIVE))) return;
      event.preventDefault();
      if (event.repeat || space) return;
      space = true;
      spacePress = target === root ? { add: event.shiftKey, panned: false } : null;
      t.attr(root, 'data-space', '');
    },
    { signal },
  );
  window.addEventListener(
    'keyup',
    (event) => {
      if (event.key !== ' ' || !space) return;
      const press = spacePress;
      release();
      if (press && !press.panned && document.activeElement === root) {
        showRing(true);
        choose(press.add);
      }
    },
    { signal },
  );
  root.addEventListener(
    'focusout',
    (event) => {
      if (!(event.relatedTarget instanceof Node && root.contains(event.relatedTarget))) release();
    },
    { signal },
  );
  // Arriving, the keys land on the selection, or on the first object (the last when coming back with Shift+Tab).
  root.addEventListener(
    'focus',
    (event) => {
      const list = objects();
      if (!active || !list.includes(active)) {
        const from = event.relatedTarget;
        const back =
          from instanceof Node &&
          !root.contains(from) &&
          (root.compareDocumentPosition(from) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0;
        activate(selected[0] ?? (back ? list.at(-1) : list[0]) ?? null);
      }
      showRing(byKeyboard());
    },
    { signal },
  );

  // Fingers on the canvas. One moves or resizes what it lands on, and pans empty space, coasting when thrown; a second
  // finger turns the gesture into a pinch that zooms about the point between them and pans with it.
  const fingers = new Map<number, { x: number; y: number }>();
  let gesture: (() => void) | null = null;
  const lifted = (event: PointerEvent): void => {
    // A finger's capture passes from what it landed on to the canvas, and that loss bubbles up: only the canvas's own
    // loss ends anything.
    if (event.type === 'lostpointercapture' && event.target !== root) return;
    fingers.delete(event.pointerId);
  };
  root.addEventListener('pointerup', lifted, { signal });
  root.addEventListener('pointercancel', lifted, { signal });
  root.addEventListener('lostpointercapture', lifted, { signal });
  /**
   * Follows one pointer until it lifts, the page takes it back, or the canvas loses it; `stop` ends it early, with no
   * throw. Its listeners also end with the disposer.
   */
  const follow = (event: PointerEvent, move: (moved: PointerEvent) => void, end: (thrown: boolean) => void): void => {
    const on = (moved: PointerEvent): void => {
      if (moved.pointerId === event.pointerId) move(moved);
    };
    const off = (thrown: boolean): void => {
      root.removeEventListener('pointermove', on);
      root.removeEventListener('pointerup', up);
      root.removeEventListener('pointercancel', up);
      root.removeEventListener('lostpointercapture', up);
      if (gesture === stop) gesture = null;
      end(thrown);
    };
    const up = (ended: PointerEvent): void => {
      if (ended.type === 'lostpointercapture' && ended.target !== root) return;
      if (ended.pointerId === event.pointerId) off(ended.type === 'pointerup');
    };
    const stop = (): void => off(false);
    gesture = stop;
    root.addEventListener('pointermove', on, { signal });
    root.addEventListener('pointerup', up, { signal });
    root.addEventListener('pointercancel', up, { signal });
    root.addEventListener('lostpointercapture', up, { signal });
  };
  const pinch = (): void => {
    const ids = [...fingers.keys()];
    const at = (): { x: number; y: number; d: number } => {
      const [a, b] = ids.map((id) => fingers.get(id) ?? { x: 0, y: 0 });
      if (!a || !b) return { x: 0, y: 0, d: 1 };
      return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, d: Math.max(1, Math.hypot(b.x - a.x, b.y - a.y)) };
    };
    const from = at();
    const z0 = view.z;
    const point = { x: (from.x - view.x) / z0, y: (from.y - view.y) / z0 };
    momentum = 0;
    t.attr(root, 'data-panning', '');
    const move = (moved: PointerEvent): void => {
      if (!ids.includes(moved.pointerId)) return;
      fingers.set(moved.pointerId, local(moved));
      const now = at();
      const z = clampZoom((z0 * now.d) / from.d);
      set(now.x - point.x * z, now.y - point.y * z, z);
    };
    const end = (ended: PointerEvent): void => {
      if (!ids.includes(ended.pointerId) || (ended.type === 'lostpointercapture' && ended.target !== root)) return;
      root.removeEventListener('pointermove', move);
      root.removeEventListener('pointerup', end);
      root.removeEventListener('pointercancel', end);
      root.removeEventListener('lostpointercapture', end);
      t.attr(root, 'data-panning', null);
    };
    root.addEventListener('pointermove', move, { signal });
    root.addEventListener('pointerup', end, { signal });
    root.addEventListener('pointercancel', end, { signal });
    root.addEventListener('lostpointercapture', end, { signal });
  };

  root.addEventListener(
    'pointerdown',
    (event) => {
      if (event.button !== 0 && event.button !== 1) return;
      const touch = event.pointerType === 'touch';
      if (touch) {
        fingers.set(event.pointerId, local(event));
        capture(root, event.pointerId);
        if (fingers.size === 2) {
          gesture?.();
          pinch();
        }
        if (fingers.size > 1) return;
      }
      root.focus({ preventScroll: true });
      showRing(false);
      momentum = 0;
      const start = local(event);
      const handle = closest(event.target, '.cz-handle');
      const object = closest(event.target, SELECTABLE);
      const sizing = handle !== null && selected.length === 1;
      // Panning: the middle button, a held space bar, the hand tool, or a finger on empty space.
      if (event.button === 1 || space || root.dataset.tool === 'hand' || (touch && !sizing && !object)) {
        event.preventDefault();
        if (spacePress) spacePress.panned = true;
        capture(root, event.pointerId);
        t.attr(root, 'data-panning', '');
        const origin = { x: view.x, y: view.y };
        const trail: { x: number; y: number; t: number }[] = [];
        follow(
          event,
          (moved) => {
            const at = local(moved);
            trail.push({ x: at.x, y: at.y, t: moved.timeStamp });
            while (trail.length > 1 && moved.timeStamp - (trail[0]?.t ?? 0) > 90) trail.shift();
            set(origin.x + at.x - start.x, origin.y + at.y - start.y, view.z);
          },
          (thrown) => {
            t.attr(root, 'data-panning', null);
            const first = trail[0];
            const last = trail.at(-1);
            if (thrown && first && last && last.t > first.t) {
              coast(((last.x - first.x) / (last.t - first.t)) * 1000, ((last.y - first.y) / (last.t - first.t)) * 1000);
            }
          },
        );
        return;
      }
      // Resizing one object by a handle.
      const item = selected[0];
      if (handle && sizing && item && selectable(item)) {
        event.preventDefault();
        capture(root, event.pointerId);
        handle.dataset.held = '';
        const from = boxOf(item);
        const h = handle.dataset.h ?? 'se';
        const own = { x: item.offsetLeft, y: item.offsetTop };
        follow(
          event,
          (moved) => {
            const at = local(moved);
            const dx = (at.x - start.x) / view.z;
            const dy = (at.y - start.y) / view.z;
            let { x, y, w, h: height } = from;
            if (h.includes('e')) w = from.w + dx;
            if (h.includes('s')) height = from.h + dy;
            if (h.includes('w')) {
              w = from.w - dx;
              x = from.x + dx;
            }
            if (h.includes('n')) {
              height = from.h - dy;
              y = from.y + dy;
            }
            if (moved.shiftKey && from.h > 0) {
              const ratio = from.w / from.h;
              if (h === 'n' || h === 's') w = height * ratio;
              else height = w / ratio;
              if (h.includes('n')) y = from.y + from.h - height;
              if (h.includes('w')) x = from.x + from.w - w;
            }
            w = Math.max(1, Math.round(w));
            height = Math.max(1, Math.round(height));
            item.style.width = `${w}px`;
            item.style.height = `${height}px`;
            item.style.left = `${Math.round(own.x + x - from.x)}px`;
            item.style.top = `${Math.round(own.y + y - from.y)}px`;
            frame(true);
          },
          () => {
            delete handle.dataset.held;
            const detail: CanvasChangeDetail = { items: [item] };
            emit(root, 'cz:resize', detail);
            say(label(root, 'resized', about([item])));
          },
        );
        return;
      }
      // Selecting and moving.
      if (object && selectable(object)) {
        event.preventDefault();
        activate(object);
        if (event.shiftKey) {
          select(selected.includes(object) ? selected.filter((one) => one !== object) : [...selected, object]);
          saySelection();
          return;
        }
        if (!selected.includes(object) && select([object])) saySelection();
        capture(root, event.pointerId);
        const moving = selected.filter((one) => !selected.some((other) => other !== one && other.contains(one)));
        const starts = moving.map((one) => ({ one, x: one.offsetLeft, y: one.offsetTop }));
        const from = union(moving.map(boxOf)) as Box;
        const others = topObjects()
          .filter((other) => !moving.some((one) => one === other || one.contains(other) || other.contains(one)))
          .map(boxOf);
        let moved = false;
        follow(
          event,
          (pointer) => {
            const at = local(pointer);
            let dx = (at.x - start.x) / view.z;
            let dy = (at.y - start.y) / view.z;
            if (!moved && Math.hypot(at.x - start.x, at.y - start.y) < 3) return;
            moved = true;
            clearGuides();
            // Snap the moving box's edges and centre to the others', within six screen pixels.
            const near = 6 / view.z;
            const lines = (b: Box, axis: 'x' | 'y'): number[] =>
              axis === 'x' ? [b.x, b.x + b.w / 2, b.x + b.w] : [b.y, b.y + b.h / 2, b.y + b.h];
            const snap = (axis: 'x' | 'y', delta: number): number => {
              const own = lines(
                { ...from, x: from.x + (axis === 'x' ? delta : 0), y: from.y + (axis === 'y' ? delta : 0) },
                axis,
              );
              let best: { shift: number; at: number; other: Box } | null = null;
              for (const other of others) {
                for (const line of lines(other, axis)) {
                  for (const mine of own) {
                    const shift = line - mine;
                    if (Math.abs(shift) < near && (!best || Math.abs(shift) < Math.abs(best.shift))) {
                      best = { shift, at: line, other };
                    }
                  }
                }
              }
              if (!best || pointer.altKey) return delta;
              const span = {
                ...from,
                x: from.x + (axis === 'x' ? delta + best.shift : dx),
                y: from.y + (axis === 'y' ? delta + best.shift : dy),
              };
              if (axis === 'x') {
                const top = Math.min(span.y, best.other.y);
                guide(true, best.at, top, Math.max(span.y + span.h, best.other.y + best.other.h));
              } else {
                const left = Math.min(span.x, best.other.x);
                guide(false, best.at, left, Math.max(span.x + span.w, best.other.x + best.other.w));
              }
              return delta + best.shift;
            };
            dx = snap('x', dx);
            dy = snap('y', dy);
            for (const { one, x, y } of starts) {
              one.style.left = `${Math.round(x + dx)}px`;
              one.style.top = `${Math.round(y + dy)}px`;
            }
            frame(true);
          },
          () => {
            clearGuides();
            if (moved) {
              const detail: CanvasChangeDetail = { items: moving };
              emit(root, 'cz:move', detail);
              say(label(root, 'moved', about(moving)));
            }
          },
        );
        return;
      }
      // A marquee from empty space, or from a locked object, which the pointer passes through.
      const before = [...selected];
      if (!event.shiftKey) select([]);
      const marquee = document.createElement('div');
      marquee.className = 'cz-marquee';
      marquee.setAttribute('aria-hidden', 'true');
      const kept = [...selected];
      // What the marquee can catch and where it stands, read once as it starts: nothing else moves meanwhile.
      let standing: { readonly one: HTMLElement; readonly at: Box }[] | null = null;
      capture(root, event.pointerId);
      follow(
        event,
        (moved) => {
          const at = local(moved);
          if (!standing) {
            if (Math.hypot(at.x - start.x, at.y - start.y) < 3) return;
            // Made through the recorder, so a canvas undone mid-drag leaves no marquee behind.
            root.append(t.made(marquee));
            standing = topObjects()
              .filter(selectable)
              .map((one) => ({ one, at: boxOf(one) }));
          }
          const l = Math.min(start.x, at.x);
          const top = Math.min(start.y, at.y);
          const w = Math.abs(at.x - start.x);
          const h = Math.abs(at.y - start.y);
          Object.assign(marquee.style, { translate: `${l}px ${top}px`, width: `${w}px`, height: `${h}px` });
          const area = { x: (l - view.x) / view.z, y: (top - view.y) / view.z, w: w / view.z, h: h / view.z };
          const caught = standing.filter(
            ({ at: b }) => b.x < area.x + area.w && b.x + b.w > area.x && b.y < area.y + area.h && b.y + b.h > area.y,
          );
          const next = [...new Set([...kept, ...caught.map(({ one }) => one)])];
          if (next.length !== selected.length || next.some((one, i) => one !== selected[i])) select(next);
        },
        () => {
          marquee.remove();
          const same = before.length === selected.length && before.every((one, i) => one === selected[i]);
          if (!same) saySelection();
        },
      );
    },
    { signal },
  );

  const zoomTo = (request: ZoomRequest): void => {
    const centre = { x: root.clientWidth / 2, y: root.clientHeight / 2 };
    const now = springs.z.target;
    if (request === 'fit') fit(topObjects().map(boxOf), true);
    else if (request === 'selection') fit(selected.map(boxOf), true);
    else if (request === 'in') zoomAt(centre.x, centre.y, STEPS.find((step) => step > now + 0.001) ?? MAX, true);
    else if (request === 'out')
      zoomAt(centre.x, centre.y, [...STEPS].reverse().find((step) => step < now - 0.001) ?? MIN, true);
    else zoomAt(centre.x, centre.y, request, true);
  };
  // A page selects objects by dispatching cz:select-items on the canvas with them as detail, say from a layers panel.
  // It selects quietly: the page that asked says what it needs to. Locked and hidden objects are left out.
  root.addEventListener(
    'cz:select-items',
    (event) => {
      if (event.target !== root) return;
      const items = (event as CustomEvent<readonly HTMLElement[]>).detail;
      if (Array.isArray(items))
        select(
          items.filter((item) => item instanceof HTMLElement && selectable(item)),
          false,
        );
    },
    { signal },
  );
  root.addEventListener(
    'cz:zoom-to',
    (event) => {
      if (event.target !== root) return;
      const request = (event as CustomEvent<ZoomRequest | undefined>).detail;
      if (request && (typeof request === 'string' || request > 0)) zoomTo(request);
    },
    { signal },
  );

  /** The objects the keys may change: the selection, less anything locked since it was chosen. */
  const changeable = (): HTMLElement[] => selected.filter(selectable);
  root.addEventListener(
    'keydown',
    (event) => {
      if (composing(event) || event.target !== root) return;
      const meta = event.metaKey || event.ctrlKey;
      const list = objects();
      if (meta && event.key === '0') zoomTo(1);
      else if (meta && event.key === '1') zoomTo('fit');
      else if (meta && event.key === '2') zoomTo('selection');
      else if (meta && (event.key === '=' || event.key === '+')) zoomTo('in');
      else if (meta && event.key === '-') zoomTo('out');
      else if (meta || (event.altKey && !event.key.startsWith('Arrow'))) return;
      else if (event.key === 'Tab') {
        // From object to object, and out of the canvas past either end, so the keys are never trapped in it.
        const index = active ? list.indexOf(active) : -1;
        const next = list[index + (event.shiftKey ? -1 : 1)];
        if (!next || index < 0) return;
        reach(next);
      } else if (event.key === 'Enter') {
        showRing(true);
        choose(event.shiftKey);
      } else if (event.key === 'Escape') {
        if (selected.length === 0) return;
        select([]);
        saySelection();
      } else if ((event.key === 'Delete' || event.key === 'Backspace') && changeable().length > 0) {
        const items = changeable();
        const detail: CanvasChangeDetail = { items };
        const accepted = root.dispatchEvent(new CustomEvent('cz:delete', { bubbles: true, cancelable: true, detail }));
        if (accepted) {
          const words = label(root, 'deleted', about(items));
          const after = active ? list.slice(list.indexOf(active)) : [];
          for (const item of items) item.remove();
          select([]);
          activate(after.find((one) => one.isConnected) ?? objects().at(-1) ?? null);
          window.clearTimeout(saying);
          if (words) announce(words);
        }
      } else if (event.key.startsWith('Arrow') && changeable().length > 0) {
        const items = changeable();
        const step = event.shiftKey ? 10 : 1;
        const dx = event.key === 'ArrowLeft' ? -step : event.key === 'ArrowRight' ? step : 0;
        const dy = event.key === 'ArrowUp' ? -step : event.key === 'ArrowDown' ? step : 0;
        const detail: CanvasChangeDetail = { items };
        if (event.altKey) {
          // Alt with the arrows: right and down grow the objects, left and up shrink them, never below a pixel.
          for (const item of items) {
            item.style.width = `${Math.max(1, item.offsetWidth + dx)}px`;
            item.style.height = `${Math.max(1, item.offsetHeight + dy)}px`;
          }
          frame(true);
          emit(root, 'cz:resize', detail);
          say(label(root, 'resized', about(items)));
        } else {
          for (const item of items) {
            item.style.left = `${item.offsetLeft + dx}px`;
            item.style.top = `${item.offsetTop + dy}px`;
          }
          frame(true);
          emit(root, 'cz:move', detail);
          say(label(root, 'moved', about(items)));
        }
      } else {
        // With nothing selected, the arrows, Home and End go from object to object.
        if (event.altKey) return;
        const next = rove(event, list, active, { orientation: 'both', rtl: rtl(root), wrap: false });
        if (!next) return;
        reach(next);
      }
      event.preventDefault();
    },
    { signal },
  );

  // First view: the zoom the page asks for, or everything fitted once the canvas has a size, which one in a closed tab
  // or panel gets only as it shows.
  const asked = Number(root.dataset.zoom);
  let unseen = !(Number.isFinite(asked) && asked > 0);
  if (!unseen) set(Number(root.dataset.x) || 0, Number(root.dataset.y) || 0, asked);
  const resized = new ResizeObserver(() => {
    if (unseen && root.clientWidth > 0 && root.clientHeight > 0) {
      unseen = false;
      fit(topObjects().map(boxOf), false);
    }
    frame(true);
  });
  resized.observe(root);

  return () => {
    observer.disconnect();
    resized.disconnect();
    controller.abort();
    momentum = 0;
    for (const id of frames) cancelAnimationFrame(id);
    frames.clear();
    window.clearTimeout(saying);
    for (const spring of Object.values(springs)) spring.stop();
    boxPlate.stop();
    ringPlate.stop();
    clearGuides();
    marked.clear();
    selected = [];
    active = null;
  };
}

/**
 * A zoom control (`.cz-zoom` with `data-controls="canvas-id"`): buttons with `data-zoom` (in, out, fit, selection or
 * a number) ask the canvas for that view, and the percentage (`.cz-zoom-value`) rolls as the zoom changes, written in
 * the page's language. A menu of presets can be any `.cz-menu` whose rows carry `data-zoom` too.
 */
export function zoomControl(root: HTMLElement): Disposer {
  const target = (): HTMLElement | null => document.getElementById(root.dataset.controls ?? '');
  const value = root.querySelector<HTMLElement>('.cz-zoom-value [data-roll], .cz-zoom-value');
  const controller = new AbortController();
  const { signal } = controller;
  const t = track(signal);
  // The percentage as the page wrote it, put back by the disposer.
  const written = value ? [...value.childNodes] : [];
  if (value) {
    t.attr(value, 'data-value', value.getAttribute('data-value'));
    t.attr(value, 'class', value.getAttribute('class'));
  }
  const ask = (raw: string | undefined): void => {
    if (!raw) return;
    const request: ZoomRequest =
      raw === 'in' || raw === 'out' || raw === 'fit' || raw === 'selection' ? raw : Number(raw);
    target()?.dispatchEvent(new CustomEvent<ZoomRequest>('cz:zoom-to', { detail: request }));
  };
  document.addEventListener(
    'click',
    (event) => {
      const button = closest(event.target, '[data-zoom]');
      if (!button) return;
      const inside = root.contains(button);
      const menu = button.closest<HTMLElement>('.cz-menu');
      const ours = menu !== null && openerOf(menu, root) !== null;
      if (inside || ours) ask(button.dataset.zoom);
    },
    { signal },
  );
  let shown = '';
  const percent = numbersOf(root, { style: 'percent', maximumFractionDigits: 0 });
  document.addEventListener(
    'cz:zoom',
    (event) => {
      if (event.target !== target() || !value) return;
      const text = percent((event as CustomEvent<CanvasZoomDetail>).detail.zoom);
      if (text === shown) return;
      shown = text;
      void roll(value, text);
    },
    { signal },
  );
  return () => {
    controller.abort();
    if (value) value.replaceChildren(...written);
  };
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior[] = [
  { selector: '.cz-canvas', attach: canvas },
  { selector: '.cz-zoom', attach: zoomControl },
];
