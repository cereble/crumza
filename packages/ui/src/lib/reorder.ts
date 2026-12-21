/**
 * The maths of putting things in a new order, by dragging or by keys, that document tabs, the sortable list and the
 * tree share. It never touches the page: positions go in, decisions come out. Every answer reads the direction a list
 * runs from the positions themselves or from an `rtl` flag, so a right-to-left page, where the first tab sits on the
 * right, reorders as a left-to-right one does.
 */
import { type RoveKey, roveIndex } from './roving.ts';

/** Where an item sits along the line its list runs: its two edges in screen pixels, left and right or top and bottom. */
export interface Span {
  readonly start: number;
  readonly end: number;
}

/** What a drag comes to so far. */
export interface DragPlan {
  /** How far the held item has moved from its place, in screen pixels, kept within the list. */
  readonly shift: number;
  /** The index the held item lands at if it is let go now. */
  readonly to: number;
  /** How far each item stands aside, by index, in screen pixels; the held item's own entry is its shift. */
  readonly offsets: readonly number[];
}

export interface DragOptions {
  /**
   * How far the held item may go. `'centres'` (the default): until its centre meets the first or last item's centre.
   * `'edges'`: until its own edge meets the outer edge of the first or last item, as tabs keep to their strip, or
   * until its centre meets that item's centre where that lies further.
   */
  readonly bounds?: 'centres' | 'edges';
}

const centreOf = (span: Span): number => (span.start + span.end) / 2;

/** The space between neighbours, whichever way the list runs. */
const gapOf = (spans: readonly Span[]): number => {
  const [a, b] = spans;
  if (!a || !b) return 0;
  return Math.max(0, b.start - a.end, a.start - b.end);
};

/**
 * Where a drag stands: the held item (`from`, among `spans` in the list's order) moved `delta` pixels by the pointer.
 * It stays between the list's two ends, whichever side each end is on. A neighbour counts as passed once the held
 * item's centre reaches the neighbour's centre, moving away from where it started; each passed neighbour stands aside
 * by the held item's size and one gap, back toward the place the held item left.
 */
export function planDrag(spans: readonly Span[], from: number, delta: number, options: DragOptions = {}): DragPlan {
  const held = spans[from];
  const first = spans[0];
  const last = spans.at(-1);
  if (!held || !first || !last) return { shift: 0, to: from, offsets: spans.map(() => 0) };
  const own = centreOf(held);
  const size = held.end - held.start;
  const centres = [Math.min(centreOf(first), centreOf(last)), Math.max(centreOf(first), centreOf(last))] as const;
  // Kept to the edges, a held item wider than an end item still reaches that item's centre, so it can pass it.
  const [low, high] =
    options.bounds === 'edges'
      ? [
          Math.min(Math.min(first.start, last.start) + size / 2, centres[0]),
          Math.max(Math.max(first.end, last.end) - size / 2, centres[1]),
        ]
      : centres;
  const at = Math.min(Math.max(low, own + delta), Math.max(low, high));
  const shift = at - own;
  const room = size + gapOf(spans);
  let to = from;
  const offsets = spans.map((span, i) => {
    if (i === from) return shift;
    const centre = centreOf(span);
    // Passed: the neighbour lies on the side the item went, and the item's centre has reached the neighbour's. Reaching
    // counts, since the clamp stops the item exactly at the last centre.
    if (centre === own || (centre - own) * (at - centre) < 0) return 0;
    to = i > from ? Math.max(to, i) : Math.min(to, i);
    return Math.sign(own - centre) * room;
  });
  return { shift, to, offsets };
}

/**
 * How far an upright wheel turn scrolls a sideways strip, as a change to its scrollLeft, or null when the turn is
 * mostly sideways already and the browser's own scrolling should stand. Turning down goes on toward the strip's end,
 * which on a right-to-left page lies to the left, where scrollLeft counts down from 0.
 */
export function wheelShift(deltaX: number, deltaY: number, rtl: boolean): number | null {
  if (Math.abs(deltaY) <= Math.abs(deltaX)) return null;
  return rtl ? -deltaY : deltaY;
}

export interface MoveOptions {
  /** The way the list runs. Default `'vertical'`. */
  readonly orientation?: 'horizontal' | 'vertical';
  /** A right-to-left page: in a row the left arrow moves on and the right arrow moves back. */
  readonly rtl?: boolean;
}

/**
 * Where an arrow key moves an item (with Alt, say) from `index` among `count`: the index it goes to, the same index at
 * an end, or null when the key does not move along this list, so the event is left alone.
 */
export function moveIndex(
  key: RoveKey | string,
  index: number,
  count: number,
  options: MoveOptions = {},
): number | null {
  const name = typeof key === 'string' ? key : key.key;
  if (!name.startsWith('Arrow')) return null;
  return roveIndex(name, index, count, {
    orientation: options.orientation ?? 'vertical',
    rtl: options.rtl ?? false,
    wrap: false,
  });
}

/** Where a row dropped on another lands. */
export type DropPosition = 'before' | 'after' | 'inside';

/**
 * Where a dragged row lands on the row under the pointer, from how far down that row the pointer is (`ratio`, 0 at its
 * top and 1 at its bottom). A leaf takes it before or after; a folder takes it inside from its middle half, and an open
 * folder from its lower quarter too, since what comes after an open folder is its first child.
 */
export function dropPosition(
  ratio: number,
  target: { readonly folder: boolean; readonly open: boolean },
): DropPosition {
  if (!target.folder) return ratio < 0.5 ? 'before' : 'after';
  if (ratio < 0.25) return 'before';
  return ratio > 0.75 && !target.open ? 'after' : 'inside';
}

/**
 * Where a tree's drop line goes, in pixels from the tree's left edge: it starts past the target row's indent (24 px
 * and `indent` for each level of `depth`) on the reading side, and runs to 4 px from the tree's other edge.
 */
export function dropLine(depth: number, indent: number, width: number, rtl: boolean): { left: number; width: number } {
  const inset = 24 + depth * indent;
  const length = Math.max(0, width - inset - 4);
  return { left: rtl ? width - inset - length : inset, width: length };
}
