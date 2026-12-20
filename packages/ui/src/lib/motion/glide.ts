import { track } from '../dom.ts';
import { byKeyboard, byTouch, calm, trackInput } from './env.ts';
import { SPRING, Spring } from './spring.ts';

export interface GlideOptions {
  /** Selector for the items the plate moves between. */
  readonly items: string;
  /** The item the plate rests on. Without it the plate only follows the pointer and keyboard focus. */
  readonly selected?: () => Element | null | undefined;
  /**
   * Follow a mouse or a pen and keyboard focus; a finger never drags the plate, it moves with the choice. Defaults to
   * true when there is no `selected`.
   */
  readonly hover?: boolean;
  /** Squeeze the plate while its item is pressed. Default true. */
  readonly press?: boolean;
  /** Extra class names for the plate, such as `cz-glide-over` to draw it above striped rows. */
  readonly className?: string;
}

export interface MoveOptions {
  readonly instant?: boolean;
}

export interface Glide {
  readonly plate: HTMLElement;
  moveTo(item: Element | null | undefined, options?: MoveOptions): void;
  /** Moves to the selected item. Call it after the selection changes. */
  select(options?: MoveOptions): void;
  hide(): void;
  destroy(): void;
}

type Edge = 'left' | 'right' | 'top' | 'bottom';
type Box = Record<Edge, number>;
const EDGES: readonly Edge[] = ['left', 'right', 'top', 'bottom'];

/**
 * Adjacent choices stretch freely. On a long flight the plate shows at most its travel limit, squeezed about the
 * moving centre, so the start and end stay intact. Gives where the shown part starts and its size.
 */
export const fit = (start: number, end: number, limit: number): readonly [start: number, size: number] => {
  const size = Math.max(0, end - start);
  const kept = Math.min(size, limit);
  return [start + (size - kept) / 2, kept];
};

/**
 * A computed `translate` in pixels, for a box `width` by `height`: a percentage is of the element's own box, as CSS
 * resolves it, not a number of pixels.
 */
export function translateOf(value: string, width: number, height: number): readonly [x: number, y: number] {
  const [x = '0', y = '0'] = value === 'none' ? [] : value.trim().split(/\s+/);
  const pixels = (part: string, size: number): number =>
    (part.endsWith('%') ? (Number.parseFloat(part) / 100) * size : Number.parseFloat(part)) || 0;
  return [pixels(x, width), pixels(y, height)];
}

/**
 * One plate for hover and selection that glides from item to item instead of items lighting up on their own.
 * The edge in front leads and the edge behind lags, so the plate stretches as it travels. Keyboard moves land at once.
 */
export function glide(host: HTMLElement, options: GlideOptions): Glide {
  const { items, selected, hover = !selected, press = true, className } = options;
  trackInput();

  const plate = document.createElement('span');
  plate.className = className ? `cz-glide ${className}` : 'cz-glide';
  plate.setAttribute('aria-hidden', 'true');
  host.prepend(plate);
  // An attribute rather than a class, so a framework that owns the class list cannot wipe it on render. Host
  // attributes are recorded, so destroy() leaves the ones the page or another part set.
  const t = track();
  t.attr(host, 'data-cz-glide-host', '');
  if (selected) t.attr(host, 'data-glide', '');

  const box: Box = { left: 0, right: 0, top: 0, bottom: 0 };
  let maxWidth = 0;
  let maxHeight = 0;
  let queued = false;
  let shown = false;
  let inside = false;
  let current: Element | null = null;

  const paint = (): void => {
    queued = false;
    const [x, w] = fit(box.left, box.right, maxWidth);
    const [y, h] = fit(box.top, box.bottom, maxHeight);
    plate.style.translate = `${x}px ${y}px`;
    plate.style.width = `${w}px`;
    plate.style.height = `${h}px`;
  };
  const edge = (key: Edge): Spring =>
    new Spring(0, {
      config: SPRING.lead,
      onUpdate: (value) => {
        box[key] = value;
        if (queued) return;
        queued = true;
        queueMicrotask(paint);
      },
    });
  const springs: Record<Edge, Spring> = {
    left: edge('left'),
    right: edge('right'),
    top: edge('top'),
    bottom: edge('bottom'),
  };
  // Moves the springs of one axis in to the part the limit shows, keeping their speed, and gives its size.
  const fold = (start: Edge, end: Edge, limit: number): number => {
    const [at, size] = fit(box[start], box[end], limit);
    if (size < box[end] - box[start]) {
      box[start] = springs[start].value = at;
      box[end] = springs[end].value = at + size;
    }
    return size;
  };

  // An item still sliding in is measured where it comes to rest, so the plate lands on its row: its own translate, or
  // that of a part between it and the host (a menu's group, a sidebar's section), running a transition or an
  // animation as a list's rows do while it opens. One moved by hand, as in a drag, is measured where it is, so the
  // plate follows it.
  const sliding = (part: Element): boolean =>
    part.getAnimations().some((animation) => {
      if (animation.playState !== 'running') return false;
      if (typeof CSSTransition !== 'undefined' && animation instanceof CSSTransition) {
        return animation.transitionProperty === 'translate';
      }
      const effect = animation.effect;
      return effect instanceof KeyframeEffect && effect.getKeyframes().some((frame) => 'translate' in frame);
    });
  const settling = (item: Element): readonly [x: number, y: number] => {
    let x = 0;
    let y = 0;
    if (typeof item.getAnimations !== 'function') return [x, y];
    for (let part: Element | null = item; part && part !== host; part = part.parentElement) {
      if (!sliding(part)) continue;
      const box = part instanceof HTMLElement ? part : null;
      const [dx, dy] = translateOf(
        getComputedStyle(part).translate,
        box?.offsetWidth ?? part.getBoundingClientRect().width,
        box?.offsetHeight ?? part.getBoundingClientRect().height,
      );
      x += dx;
      y += dy;
    }
    return [x, y];
  };

  // How much the transforms on the host and above it scale it on screen, as while a menu or a list's popup grows in.
  // Read from the transforms themselves, so a host a hair from its full size is measured as exactly as one far from
  // it. The top layer, where popovers and modal dialogs draw, takes no transform from the elements around it.
  const transforms = (): readonly [x: number, y: number] => {
    let x = 1;
    let y = 1;
    for (let node: Element | null = host; node; node = node.parentElement) {
      const style = getComputedStyle(node);
      if (style.scale !== 'none') {
        const [sx = 1, sy = sx] = style.scale.split(' ').map(Number.parseFloat);
        x *= sx;
        y *= sy;
      }
      if (style.transform !== 'none') {
        const matrix = new DOMMatrixReadOnly(style.transform);
        x *= Math.hypot(matrix.a, matrix.b);
        y *= Math.hypot(matrix.c, matrix.d);
      }
      if (node.matches(':popover-open, :modal')) break;
    }
    return [x || 1, y || 1];
  };
  // CSS zoom on the host or above it enlarges what is measured on screen but not the plate's own pixels. Browsers
  // that have currentCSSZoom say how much; elsewhere it is the host's size on screen against its layout size, less
  // its transforms. That layout size is whole pixels, so a ratio within a hair of 1 is taken as no zoom at all.
  const zoom = (sx: number): number => {
    if ('currentCSSZoom' in host && typeof host.currentCSSZoom === 'number') return host.currentCSSZoom || 1;
    const width = host.offsetWidth;
    const ratio = width > 0 ? host.getBoundingClientRect().width / width / sx : 1;
    return Number.isFinite(ratio) && Math.abs(ratio - 1) > 0.02 ? ratio : 1;
  };
  const scale = (): readonly [x: number, y: number] => {
    const [x, y] = transforms();
    const z = zoom(x);
    return [x * z, y * z];
  };

  // An item's own scale on this frame: sunk while it is pressed, lifted while it is dragged.
  const own = (item: Element): readonly [x: number, y: number] => {
    const value = getComputedStyle(item).scale;
    if (value === 'none') return [1, 1];
    const [x = 1, y = x] = value.split(' ').map(Number.parseFloat);
    return [x || 1, y || 1];
  };
  // Boxes are measured in the host's own layout space, so a host that is still scaling in (a menu opening) gives
  // the size its items will have, not the size they have on this frame. The same goes for the item itself: chosen
  // while its press still shows, it is measured at the size it rests at, about the middle it scales from, or the plate
  // would stay a hair small once the press lets go.
  const measure = (item: Element): Box => {
    const outer = host.getBoundingClientRect();
    const inner = item.getBoundingClientRect();
    const [sx, sy] = scale();
    const [ix, iy] = own(item);
    const [slideX, slideY] = settling(item);
    const width = inner.width / ix;
    const height = inner.height / iy;
    const x = inner.left + (inner.width - width) / 2;
    const y = inner.top + (inner.height - height) / 2;
    const left = (x - outer.left) / sx - host.clientLeft + host.scrollLeft - slideX;
    const top = (y - outer.top) / sy - host.clientTop + host.scrollTop - slideY;
    return { left, top, right: left + width / sx, bottom: top + height / sy };
  };
  const show = (): void => {
    shown = true;
    plate.dataset.shown = '';
  };
  const hide = (): void => {
    shown = false;
    delete plate.dataset.shown;
  };
  const moveTo = (item: Element | null | undefined, { instant = false }: MoveOptions = {}): void => {
    if (!item) {
      hide();
      return;
    }
    if (current !== item) {
      watch(item);
      current = item;
    }
    const next = measure(item);
    // A new flight starts from the plate as painted, not from the stretch hidden behind the limit: a fast sweep then
    // never raises the limit flight after flight, and a new limit can never jump the plate.
    maxWidth = Math.max(fold('left', 'right', maxWidth), next.right - next.left + 34);
    maxHeight = Math.max(fold('top', 'bottom', maxHeight), next.bottom - next.top + 20);
    if (!shown || instant || byKeyboard() || calm(host)) {
      for (const key of EDGES) springs[key].jump(next[key]);
      paint();
      show();
      return;
    }
    const right = next.left > springs.left.target;
    const down = next.top > springs.top.target;
    springs.right.to(next.right, right ? SPRING.lead : SPRING.lag);
    springs.left.to(next.left, right ? SPRING.lag : SPRING.lead);
    springs.bottom.to(next.bottom, down ? SPRING.lead : SPRING.lag);
    springs.top.to(next.top, down ? SPRING.lag : SPRING.lead);
  };
  const rest = (): void => (selected ? moveTo(selected()) : hide());
  const itemAt = (target: EventTarget | null): Element | null =>
    target instanceof Element ? target.closest(items) : null;
  // An item belongs to the nearest plate host above it, so a menu's plate never follows rows of a submenu inside it.
  const usable = (item: Element | null): item is Element =>
    item !== null &&
    host.contains(item) &&
    item.parentElement?.closest('[data-cz-glide-host]') === host &&
    !item.matches(':disabled, [aria-disabled="true"]');

  const controller = new AbortController();
  const { signal } = controller;
  if (hover) {
    // Hover belongs to a mouse or a pen. A finger landing on an item is not hovering it, and would only drag the plate
    // off the choice; on a touch screen the plate moves when the choice does.
    host.addEventListener(
      'pointerover',
      (event) => {
        if (event.pointerType === 'touch') return;
        inside = true;
        const item = itemAt(event.target);
        if (usable(item) && (item !== current || !shown)) moveTo(item);
      },
      { signal },
    );
    host.addEventListener(
      'pointerleave',
      (event) => {
        if (event.pointerType === 'touch') return;
        inside = false;
        rest();
      },
      { signal },
    );
    // Focus moves the plate however it arrived (keys, a screen reader, a switch), except from a tap, which would leave
    // a hover look behind; only keys land at once.
    host.addEventListener(
      'focusin',
      (event) => {
        const item = itemAt(event.target);
        if (usable(item) && !byTouch()) moveTo(item, { instant: byKeyboard() });
      },
      { signal },
    );
    host.addEventListener(
      'focusout',
      (event) => {
        const next = event.relatedTarget instanceof Node ? event.relatedTarget : null;
        if (!inside && !host.contains(next)) rest();
      },
      { signal },
    );
  }
  // The host says whether the press on it is a finger's (data-cz-touch), the one input the plate does not follow,
  // so an item can answer that press itself, on any screen, and never double the plate for a mouse.
  host.addEventListener(
    'pointerdown',
    (event) => {
      t.attr(host, 'data-cz-touch', event.pointerType === 'touch' ? '' : null);
    },
    { capture: true, signal },
  );
  if (press) {
    host.addEventListener(
      'pointerdown',
      (event) => {
        if (shown && current !== null && itemAt(event.target) === current) plate.dataset.pressed = '';
      },
      { signal },
    );
    const release = (): void => {
      delete plate.dataset.pressed;
    };
    for (const type of ['pointerup', 'pointercancel', 'pointerleave'] as const) {
      host.addEventListener(type, release, { signal });
    }
  }
  const observer = new ResizeObserver(() => {
    // Observing a new selection immediately queues a notification, even if nothing resized. Preserve its velocity
    // when the target hasn't moved; follow a hair's move on the springs, so the plate ends exactly on its item.
    if (!current || !shown) return;
    const next = measure(current);
    const moved = Math.max(...EDGES.map((key) => Math.abs(next[key] - springs[key].target)));
    if (moved > 0.5) moveTo(current, { instant: true });
    else if (moved > 0.01) for (const key of EDGES) springs[key].to(next[key]);
  });
  observer.observe(host);
  // The item and every part between it and the host: one of them resizing can move the item without the host
  // resizing, as a sidebar section does when it opens around its rows.
  let watched: Element[] = [];
  const watch = (item: Element): void => {
    for (const part of watched) observer.unobserve(part);
    watched = [];
    for (let part: Element | null = item; part && part !== host; part = part.parentElement) {
      observer.observe(part, { box: 'border-box' });
      watched.push(part);
    }
  };
  if (selected) moveTo(selected(), { instant: true });

  return {
    plate,
    moveTo,
    hide,
    select: (moveOptions) => {
      if (selected) moveTo(selected(), moveOptions);
    },
    destroy: () => {
      controller.abort();
      observer.disconnect();
      for (const key of EDGES) springs[key].stop();
      plate.remove();
      t();
    },
  };
}
