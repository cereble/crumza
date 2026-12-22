/**
 * Arrow-key movement through a set of items, the one mapping every list, toolbar, tab row and grid shares. It only
 * answers where focus or the choice goes; the part moves it, so roving tabindex and aria-activedescendant both fit.
 */

/** Which arrows move: left and right, up and down, all four (right and down forward), or a grid of rows. */
export type RoveOrientation = 'horizontal' | 'vertical' | 'both' | 'grid';

export interface RoveOptions {
  /** Default `'horizontal'`. */
  readonly orientation?: RoveOrientation;
  /** A right-to-left page: left and right swap, so the right arrow goes back. Up and down never swap. */
  readonly rtl?: boolean;
  /** Past the last item to the first and back. Default true for a row or a column, false for a grid. */
  readonly wrap?: boolean;
  /** Items per row in a grid, laid out in reading order. Required for `'grid'`. */
  readonly columns?: number;
}

/** What roving reads from a key press. */
export interface RoveKey {
  readonly key: string;
  readonly altKey?: boolean;
  readonly ctrlKey?: boolean;
  readonly metaKey?: boolean;
}

/**
 * The index a key moves to from `index` among `count` items, or null when the key does not rove (then leave the event
 * alone; otherwise prevent its default). Home and End go to the first and last item; in a grid they go to the start
 * and end of the row, and with Control (Command on a Mac) to the first and last cell. From no item (`index` -1),
 * forward keys go to the first and back keys to the last. A key with Alt never roves, nor, outside a grid, one with
 * Control or Command: those are the browser's or the page's own, such as Alt+Left for Back.
 */
export function roveIndex(
  event: RoveKey | string,
  index: number,
  count: number,
  options: RoveOptions = {},
): number | null {
  const press: RoveKey = typeof event === 'string' ? { key: event } : event;
  const { key, altKey = false, ctrlKey = false, metaKey = false } = press;
  const { orientation = 'horizontal', rtl = false } = options;
  const grid = orientation === 'grid';
  if (count <= 0 || altKey || (!grid && (ctrlKey || metaKey))) return null;
  const wrap = options.wrap ?? !grid;
  const columns = grid ? Math.max(1, Math.floor(options.columns ?? count)) : count;
  const last = count - 1;
  const at = Math.min(index, last);
  const right = rtl ? -1 : 1;
  const sideways = orientation === 'horizontal' || orientation === 'both' || grid;
  const upright = orientation === 'vertical' || orientation === 'both' || grid;

  // How far each key goes: across a row one item, down a column a whole row in a grid.
  const step: Record<string, number> = {};
  if (sideways) Object.assign(step, { ArrowRight: right, ArrowLeft: -right });
  if (upright) Object.assign(step, { ArrowDown: grid ? columns : 1, ArrowUp: grid ? -columns : -1 });

  if (key === 'Home' || key === 'End') {
    const start = key === 'Home';
    if (!grid || ctrlKey || metaKey || at < 0) return start ? 0 : last;
    const row = at - (at % columns);
    return start ? row : Math.min(row + columns - 1, last);
  }
  const by = step[key];
  if (by === undefined) return null;
  if (at < 0) return by > 0 ? 0 : last;
  if (grid) {
    const next = at + by;
    const across = key === 'ArrowLeft' || key === 'ArrowRight';
    // A grid keeps to its row going across, and to its column going down; with wrap, it comes round the same line.
    if (across) {
      const row = at - (at % columns);
      const end = Math.min(row + columns - 1, last);
      if (next >= row && next <= end) return next;
      return wrap ? (next < row ? end : row) : at;
    }
    if (next >= 0 && next <= last) return next;
    if (!wrap) return at;
    const column = at % columns;
    if (by > 0) return column;
    const bottom = last - (last % columns) + column;
    return bottom > last ? bottom - columns : bottom;
  }
  const next = at + Math.sign(by);
  if (next >= 0 && next <= last) return next;
  return wrap ? (next < 0 ? last : 0) : at;
}

/**
 * The item a key moves to from `current` among `items`, or undefined when the key does not rove: roveIndex over a
 * list. Leave out disabled items before you call it if focus should skip them.
 *
 * ```ts
 * const next = rove(event, items, item, { orientation: 'horizontal', rtl: rtl(root) });
 * if (next) { event.preventDefault(); next.focus(); }
 * ```
 */
export function rove<T>(
  event: RoveKey,
  items: readonly T[],
  current: T | null,
  options: RoveOptions = {},
): T | undefined {
  const index = current === null ? -1 : items.indexOf(current);
  const next = roveIndex(event, index, items.length, options);
  return next === null ? undefined : items[next];
}
