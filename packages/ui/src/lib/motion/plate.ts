import { SPRING, Spring } from './spring.ts';

/** A box by its four edges, in pixels from its host's top left corner: left, top, right, bottom. */
export interface Edges {
  readonly l: number;
  readonly t: number;
  readonly r: number;
  readonly b: number;
}

export interface PlateMove {
  /** Lands at once, as the first showing, a keyboard change and reduced motion do. */
  readonly instant?: boolean;
  /**
   * The edges in front lead and the ones behind lag, so the plate stretches toward where it goes and then settles, as
   * a spreadsheet's cursor does. Without it every edge leads and the plate keeps its shape as it glides.
   */
  readonly stretch?: boolean;
}

export interface EdgePlate {
  /** Glides the plate to a box, or lands it there. */
  move(to: Edges, options?: PlateMove): void;
  /** Where the edges are heading. */
  readonly target: Edges;
  /** Stops every edge where it is, and writes nothing more until the next move; call it from a disposer. */
  stop(): void;
}

const SIDES = ['l', 't', 'r', 'b'] as const;

/**
 * A selection plate on four springs, one for each edge: the canvas's selection box, the spreadsheet's cursor and range,
 * the find bar's current match. Each edge moves on its own, so a plate going somewhere larger grows as it travels. It
 * writes the element's `translate`, `width` and `height` once for each batch of spring updates, in a microtask, so four
 * edges that move together paint once. The element starts at the top left of its positioned host. Inside a subtree
 * set to `data-motion="reduce"`, as under the system setting, every move lands at once.
 */
export function edgePlate(element: HTMLElement): EdgePlate {
  const box = { l: 0, t: 0, r: 0, b: 0 };
  let queued = false;
  let stopped = false;
  const paint = (): void => {
    queued = false;
    if (stopped) return;
    element.style.translate = `${box.l}px ${box.t}px`;
    element.style.width = `${Math.max(0, box.r - box.l)}px`;
    element.style.height = `${Math.max(0, box.b - box.t)}px`;
  };
  // The springs know their element, so a subtree that asks for less motion lands the plate at once.
  const edge = (side: keyof typeof box): Spring =>
    new Spring(0, {
      config: SPRING.lead,
      element,
      onUpdate: (value) => {
        box[side] = value;
        if (queued) return;
        queued = true;
        queueMicrotask(paint);
      },
    });
  const springs = { l: edge('l'), t: edge('t'), r: edge('r'), b: edge('b') };
  return {
    move(to, { instant = false, stretch = false } = {}) {
      stopped = false;
      const right = to.l > springs.l.target;
      const down = to.t > springs.t.target;
      for (const side of SIDES) {
        if (instant) {
          springs[side].jump(to[side]);
          continue;
        }
        const ahead = side === 'l' || side === 'r' ? (side === 'r') === right : (side === 'b') === down;
        springs[side].to(to[side], !stretch || ahead ? SPRING.lead : SPRING.lag);
      }
    },
    get target() {
      return { l: springs.l.target, t: springs.t.target, r: springs.r.target, b: springs.b.target };
    },
    stop() {
      stopped = true;
      for (const side of SIDES) springs[side].stop();
    },
  };
}
