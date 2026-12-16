import { closest, composing, emit } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import { roll } from '../lib/motion/effects.ts';
import { calm, capture, type Disposer } from '../lib/motion/env.ts';
import { SPRING, Spring } from '../lib/motion/spring.ts';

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
/** What `cz:move` and `cz:resize` carry: the objects that changed, at their new places. */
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

const clampZoom = (zoom: number): number => Math.min(MAX, Math.max(MIN, zoom));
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
 * placed in world pixels with left, top, width and height). Trackpad scrolling, the wheel, a held space bar or the
 * middle button pan, and a throw coasts; Ctrl or Cmd with the wheel, or a pinch, zooms about the pointer. A click
 * selects (Shift adds), a drag moves the selection and snaps it to the other objects' edges and centres, handles
 * resize one object (Shift keeps its shape), and a drag on empty space selects with a marquee. With the canvas
 * focused: arrows nudge (Shift ten), Delete fires `cz:delete` (cancel it to keep them), Escape clears, Cmd 0 shows
 * actual size, Cmd 1 fits everything, Cmd + and − step. Fires `cz:select`, `cz:move`, `cz:resize` and `cz:zoom`;
 * listens for `cz:zoom-to` with a `ZoomRequest`.
 */
export function canvas(root: HTMLElement): Disposer {
  const world = root.querySelector<HTMLElement>('.cz-canvas-world');
  if (!world) return () => {};
  if (!root.hasAttribute('tabindex')) root.tabIndex = 0;

  // The view: where the world sits and how large. Animated changes run on springs; direct ones jump them.
  let painted = false;
  const view = { x: 0, y: 0, z: 1 };
  let told = 0;
  const tell = (): void => {
    if (told) return;
    told = requestAnimationFrame(() => {
      told = 0;
      const detail: CanvasZoomDetail = { zoom: view.z, x: view.x, y: view.y };
      emit(root, 'cz:zoom', detail);
    });
  };
  const paint = (): void => {
    painted = false;
    world.style.transform = `translate(${view.x}px, ${view.y}px) scale(${view.z})`;
    root.style.setProperty('--cz-canvas-zoom', String(view.z));
    root.style.setProperty('--cz-canvas-x', `${view.x}px`);
    root.style.setProperty('--cz-canvas-y', `${view.y}px`);
    frame(true);
    tell();
  };
  const schedule = (): void => {
    if (painted) return;
    painted = true;
    requestAnimationFrame(paint);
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
  const objects = (): HTMLElement[] =>
    [...world.querySelectorAll<HTMLElement>(SELECTABLE)].filter((item) => !item.closest('[data-hidden]'));
  const topObjects = (): HTMLElement[] => objects().filter((item) => item.parentElement?.closest(SELECTABLE) === null);
  const fit = (boxes: readonly Box[], animate: boolean): void => {
    const all = union(boxes);
    if (!all) return;
    const pad = 48;
    const z = clampZoom(Math.min((root.clientWidth - pad * 2) / all.w, (root.clientHeight - pad * 2) / all.h, 1));
    set((root.clientWidth - all.w * z) / 2 - all.x * z, (root.clientHeight - all.h * z) / 2 - all.y * z, z, animate);
  };

  // The selection box and its handles glide from object to object.
  let selected: HTMLElement[] = [];
  const box = document.createElement('div');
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
  const edges = { l: 0, t: 0, r: 0, b: 0 };
  let edgePainted = false;
  const paintEdges = (): void => {
    edgePainted = false;
    box.style.translate = `${edges.l}px ${edges.t}px`;
    box.style.width = `${Math.max(0, edges.r - edges.l)}px`;
    box.style.height = `${Math.max(0, edges.b - edges.t)}px`;
  };
  const edge = (key: keyof typeof edges): Spring =>
    new Spring(0, {
      config: SPRING.lead,
      onUpdate: (v) => {
        edges[key] = v;
        if (edgePainted) return;
        edgePainted = true;
        queueMicrotask(paintEdges);
      },
    });
  const boxSprings = { l: edge('l'), t: edge('t'), r: edge('r'), b: edge('b') };
  /** Puts the selection box on the selection: at once while the view moves, gliding when the selection changes. */
  const frame = (instant = false): void => {
    const all = union(selected.map(boxOf));
    if (!all) {
      delete box.dataset.shown;
      return;
    }
    const target = {
      l: view.x + all.x * view.z,
      t: view.y + all.y * view.z,
      r: view.x + (all.x + all.w) * view.z,
      b: view.y + (all.y + all.h) * view.z,
    };
    const shown = 'shown' in box.dataset;
    for (const key of ['l', 't', 'r', 'b'] as const) {
      if (instant || !shown || calm(root)) boxSprings[key].jump(target[key]);
      else boxSprings[key].to(target[key], SPRING.lead);
    }
    size.textContent = `${Math.round(all.w)} × ${Math.round(all.h)}`;
    // On screen, an edge handle's 44 px target needs room between the two corner handles (9 px between them).
    box.toggleAttribute('data-narrow', target.r - target.l < 53);
    box.toggleAttribute('data-short', target.b - target.t < 53);
    box.dataset.shown = '';
    for (const handle of box.querySelectorAll<HTMLElement>('.cz-handle')) handle.hidden = selected.length !== 1;
  };
  const select = (items: HTMLElement[]): void => {
    selected = items.filter((item, i) => items.indexOf(item) === i);
    for (const item of objects()) item.toggleAttribute('data-selected', selected.includes(item));
    frame();
    const detail: CanvasSelectDetail = { items: selected };
    emit(root, 'cz:select', detail);
  };

  // Guides: lines that flash in where a moving selection lines up with another object.
  const guides: HTMLElement[] = [];
  const clearGuides = (): void => {
    for (const guide of guides.splice(0)) guide.remove();
  };
  const guide = (vertical: boolean, at: number, from: number, to: number): void => {
    const line = document.createElement('div');
    line.className = 'cz-guide';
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

  const controller = new AbortController();
  const { signal } = controller;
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
      if (Math.hypot(vx, vy) > 8) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  let space = false;
  window.addEventListener(
    'keydown',
    (event) => {
      if (event.key !== ' ' || event.repeat || composing(event)) return;
      const target = event.target instanceof Element ? event.target : null;
      if (target?.closest('input, textarea, [contenteditable]')) return;
      if (!root.matches(':hover') && !root.contains(document.activeElement)) return;
      event.preventDefault();
      space = true;
      root.dataset.space = '';
    },
    { signal },
  );
  window.addEventListener(
    'keyup',
    (event) => {
      if (event.key !== ' ') return;
      space = false;
      delete root.dataset.space;
    },
    { signal },
  );

  // Fingers on the canvas. One moves or resizes what it lands on, and pans empty space, coasting when thrown; a second
  // finger turns the gesture into a pinch that zooms about the point between them and pans with it.
  const fingers = new Map<number, { x: number; y: number }>();
  let gesture: (() => void) | null = null;
  const lifted = (event: PointerEvent): void => {
    fingers.delete(event.pointerId);
  };
  root.addEventListener('pointerup', lifted, { signal });
  root.addEventListener('pointercancel', lifted, { signal });
  /** Follows one pointer until it lifts, or the page takes it back; `stop` ends it early, with no throw. */
  const follow = (event: PointerEvent, move: (moved: PointerEvent) => void, end: (thrown: boolean) => void): void => {
    const on = (moved: PointerEvent): void => {
      if (moved.pointerId === event.pointerId) move(moved);
    };
    const off = (thrown: boolean): void => {
      root.removeEventListener('pointermove', on);
      root.removeEventListener('pointerup', up);
      root.removeEventListener('pointercancel', up);
      if (gesture === stop) gesture = null;
      end(thrown);
    };
    const up = (ended: PointerEvent): void => {
      if (ended.pointerId === event.pointerId) off(ended.type === 'pointerup');
    };
    const stop = (): void => off(false);
    gesture = stop;
    root.addEventListener('pointermove', on);
    root.addEventListener('pointerup', up);
    root.addEventListener('pointercancel', up);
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
    const world = { x: (from.x - view.x) / z0, y: (from.y - view.y) / z0 };
    momentum = 0;
    root.dataset.panning = '';
    const move = (moved: PointerEvent): void => {
      if (!ids.includes(moved.pointerId)) return;
      fingers.set(moved.pointerId, local(moved));
      const now = at();
      const z = clampZoom((z0 * now.d) / from.d);
      set(now.x - world.x * z, now.y - world.y * z, z);
    };
    const end = (ended: PointerEvent): void => {
      if (!ids.includes(ended.pointerId)) return;
      root.removeEventListener('pointermove', move);
      root.removeEventListener('pointerup', end);
      root.removeEventListener('pointercancel', end);
      delete root.dataset.panning;
    };
    root.addEventListener('pointermove', move);
    root.addEventListener('pointerup', end);
    root.addEventListener('pointercancel', end);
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
      momentum = 0;
      const start = local(event);
      const handle = closest(event.target, '.cz-handle');
      const object = closest(event.target, SELECTABLE);
      const sizing = handle !== null && selected.length === 1;
      // Panning: the middle button, a held space bar, the hand tool, or a finger on empty space.
      if (event.button === 1 || space || root.dataset.tool === 'hand' || (touch && !sizing && !object)) {
        event.preventDefault();
        capture(root, event.pointerId);
        root.dataset.panning = '';
        const origin = { x: view.x, y: view.y };
        const track: { x: number; y: number; t: number }[] = [];
        follow(
          event,
          (moved) => {
            const at = local(moved);
            track.push({ x: at.x, y: at.y, t: moved.timeStamp });
            while (track.length > 1 && moved.timeStamp - (track[0]?.t ?? 0) > 90) track.shift();
            set(origin.x + at.x - start.x, origin.y + at.y - start.y, view.z);
          },
          (thrown) => {
            delete root.dataset.panning;
            const first = track[0];
            const last = track.at(-1);
            if (thrown && first && last && last.t > first.t) {
              coast(((last.x - first.x) / (last.t - first.t)) * 1000, ((last.y - first.y) / (last.t - first.t)) * 1000);
            }
          },
        );
        return;
      }
      // Resizing one object by a handle.
      if (handle && sizing) {
        event.preventDefault();
        capture(root, event.pointerId);
        handle.dataset.held = '';
        const item = selected[0] as HTMLElement;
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
          },
        );
        return;
      }
      // Selecting and moving.
      if (object && !object.closest('[data-locked]')) {
        event.preventDefault();
        if (event.shiftKey) {
          select(selected.includes(object) ? selected.filter((one) => one !== object) : [...selected, object]);
          return;
        }
        if (!selected.includes(object)) select([object]);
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
            const reach = 6 / view.z;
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
                    if (Math.abs(shift) < reach && (!best || Math.abs(shift) < Math.abs(best.shift))) {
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
            }
          },
        );
        return;
      }
      // A marquee from empty space.
      if (!event.shiftKey) select([]);
      const marquee = document.createElement('div');
      marquee.className = 'cz-marquee';
      let shown = false;
      const kept = [...selected];
      capture(root, event.pointerId);
      follow(
        event,
        (moved) => {
          const at = local(moved);
          if (!shown && Math.hypot(at.x - start.x, at.y - start.y) < 3) return;
          if (!shown) {
            root.append(marquee);
            shown = true;
          }
          const l = Math.min(start.x, at.x);
          const t = Math.min(start.y, at.y);
          const w = Math.abs(at.x - start.x);
          const h = Math.abs(at.y - start.y);
          Object.assign(marquee.style, { translate: `${l}px ${t}px`, width: `${w}px`, height: `${h}px` });
          const area = { x: (l - view.x) / view.z, y: (t - view.y) / view.z, w: w / view.z, h: h / view.z };
          const caught = topObjects().filter((item) => {
            const b = boxOf(item);
            return b.x < area.x + area.w && b.x + b.w > area.x && b.y < area.y + area.h && b.y + b.h > area.y;
          });
          select([...kept, ...caught]);
        },
        () => marquee.remove(),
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
  // A page selects objects by dispatching cz:select-items with them as detail, say from a layers panel.
  root.addEventListener(
    'cz:select-items',
    (event) => {
      const items = (event as CustomEvent<readonly HTMLElement[]>).detail;
      if (Array.isArray(items)) select(items.filter((item) => world.contains(item)));
    },
    { signal },
  );
  root.addEventListener(
    'cz:zoom-to',
    (event) => {
      const request = (event as CustomEvent<ZoomRequest>).detail;
      if (request !== undefined) zoomTo(request);
    },
    { signal },
  );
  root.addEventListener(
    'keydown',
    (event) => {
      if (composing(event) || event.target !== root) return;
      const meta = event.metaKey || event.ctrlKey;
      if (meta && event.key === '0') zoomTo(1);
      else if (meta && event.key === '1') zoomTo('fit');
      else if (meta && event.key === '2') zoomTo('selection');
      else if (meta && (event.key === '=' || event.key === '+')) zoomTo('in');
      else if (meta && event.key === '-') zoomTo('out');
      else if (event.key === 'Escape') select([]);
      else if ((event.key === 'Delete' || event.key === 'Backspace') && selected.length > 0) {
        const detail: CanvasChangeDetail = { items: selected };
        const accepted = root.dispatchEvent(new CustomEvent('cz:delete', { bubbles: true, cancelable: true, detail }));
        if (accepted) {
          for (const item of selected) item.remove();
          select([]);
        }
      } else if (event.key.startsWith('Arrow') && selected.length > 0) {
        const step = event.shiftKey ? 10 : 1;
        const dx = event.key === 'ArrowLeft' ? -step : event.key === 'ArrowRight' ? step : 0;
        const dy = event.key === 'ArrowUp' ? -step : event.key === 'ArrowDown' ? step : 0;
        for (const item of selected) {
          item.style.left = `${item.offsetLeft + dx}px`;
          item.style.top = `${item.offsetTop + dy}px`;
        }
        frame(true);
        const detail: CanvasChangeDetail = { items: selected };
        emit(root, 'cz:move', detail);
      } else return;
      event.preventDefault();
    },
    { signal },
  );

  const observer = new ResizeObserver(() => frame(true));
  observer.observe(root);
  // First view: everything fitted, or the zoom the page asks for.
  const asked = Number(root.dataset.zoom);
  if (Number.isFinite(asked) && asked > 0) set(Number(root.dataset.x) || 0, Number(root.dataset.y) || 0, asked);
  else requestAnimationFrame(() => fit(topObjects().map(boxOf), false));

  return () => {
    controller.abort();
    observer.disconnect();
    momentum = 0;
    for (const spring of [...Object.values(springs), ...Object.values(boxSprings)]) spring.stop();
    clearGuides();
    box.remove();
  };
}

/**
 * A zoom control (`.cz-zoom` with `data-controls="canvas-id"`): buttons with `data-zoom` (in, out, fit, selection or
 * a number) ask the canvas for that view, and the percentage (`.cz-zoom-value`) rolls as the zoom changes. A menu
 * of presets can be any `.cz-menu` whose rows carry `data-zoom` too.
 */
export function zoomControl(root: HTMLElement): Disposer {
  const target = (): HTMLElement | null => document.getElementById(root.dataset.controls ?? '');
  const value = root.querySelector<HTMLElement>('.cz-zoom-value [data-roll], .cz-zoom-value');
  const controller = new AbortController();
  const { signal } = controller;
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
      const ours = menu?.id && root.querySelector(`[popovertarget="${CSS.escape(menu.id)}"]`);
      if (inside || ours) ask(button.dataset.zoom);
    },
    { signal },
  );
  let shown = '';
  document.addEventListener(
    'cz:zoom',
    (event) => {
      if (event.target !== target() || !value) return;
      const text = `${Math.round((event as CustomEvent<CanvasZoomDetail>).detail.zoom * 100)}%`;
      if (text === shown) return;
      shown = text;
      void roll(value, text);
    },
    { signal },
  );
  return () => controller.abort();
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior[] = [
  { selector: '.cz-canvas', attach: canvas },
  { selector: '.cz-zoom', attach: zoomControl },
];
