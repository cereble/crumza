import { closest, combine, localeOf, track } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import { type Disposer, uniqueId } from '../lib/motion/env.ts';
import { glide } from '../lib/motion/glide.ts';
import { reorder } from '../lib/motion/layout.ts';
import { nextDirection, type SortCell, sortRows } from './table-sort.ts';

// Only a row that acts reacts: one holding a link, a button or a field, or one marked data-interactive. A row of data
// stays still under the pointer and under a press, so it never reads as something to click.
const ACTING = 'tbody tr:is([data-interactive], :has(a[href], button, [role="button"], input, select, textarea))';

/**
 * While a wide or tall table scrolls inside `root`, the scroll area takes keyboard focus, so the arrow keys can scroll
 * it, and it is named after the table: its caption, or its own label. Attributes the page wrote itself are left alone.
 */
function scrollFocus(root: HTMLElement, signal: AbortSignal): void {
  const t = track(signal);
  const table = root.querySelector('table');
  const own = (name: string): boolean => !root.hasAttribute(name);
  const takes = { tabindex: own('tabindex'), role: own('role'), name: own('aria-label') && own('aria-labelledby') };
  const fit = (): void => {
    const scrolls = root.scrollWidth - root.clientWidth > 1 || root.scrollHeight - root.clientHeight > 1;
    if (takes.tabindex) t.attr(root, 'tabindex', scrolls ? '0' : null);
    const caption = table?.caption;
    if (scrolls && caption && !caption.id) t.attr(caption, 'id', uniqueId('cz-caption'));
    const labelledBy = caption?.id ?? table?.getAttribute('aria-labelledby') ?? null;
    const label = labelledBy === null ? (table?.getAttribute('aria-label') ?? null) : null;
    const named = labelledBy !== null || label !== null;
    if (takes.role) t.attr(root, 'role', scrolls && named ? 'region' : null);
    if (!takes.name) return;
    t.attr(root, 'aria-labelledby', scrolls ? labelledBy : null);
    t.attr(root, 'aria-label', scrolls ? label : null);
  };
  fit();
  if (typeof ResizeObserver === 'undefined') return;
  const sizes = new ResizeObserver(fit);
  sizes.observe(root);
  if (table) sizes.observe(table);
  signal.addEventListener('abort', () => sizes.disconnect(), { once: true });
}

/**
 * A table in `.cz-table-scroll`: one wash glides over a row that acts, under the pointer. A `.cz-table-sort` button in a
 * header sorts by that column (as numbers when the header has `data-num`, read in the page's language), blank cells
 * last, and the rows slide to their new places. While the table scrolls, its scroll area takes keyboard focus.
 */
export function table(root: HTMLElement): Disposer {
  const plate = glide(root, { items: ACTING, className: 'cz-glide-over' });
  const controller = new AbortController();
  const { signal } = controller;
  scrollFocus(root, signal);
  // Over a row of data the wash leaves, rather than staying on the last row that acts.
  root.addEventListener(
    'pointerover',
    (event) => {
      const row = closest(event.target, 'tbody tr');
      if (event.pointerType !== 'touch' && row && !row.matches(ACTING)) plate.hide();
    },
    { signal },
  );
  root.addEventListener(
    'click',
    (event) => {
      const button = closest(event.target, '.cz-table-sort');
      const cell = button?.closest('th');
      const body = root.querySelector('tbody');
      if (!button || !cell || !body) return;
      const column = [...(cell.parentElement?.children ?? [])].indexOf(cell);
      const direction = nextDirection(cell.getAttribute('aria-sort'));
      // The order is the page's now, as the rows' new places are, so a dispose leaves both as they are.
      for (const other of root.querySelectorAll('th[aria-sort]')) other.removeAttribute('aria-sort');
      cell.setAttribute('aria-sort', direction);
      const cellOf = (row: HTMLTableRowElement): SortCell => {
        const target = row.cells[column];
        return { text: target?.textContent ?? '', value: target?.getAttribute('data-value') };
      };
      const rows = [...body.rows];
      const sorted = sortRows(rows, cellOf, {
        numeric: cell.hasAttribute('data-num'),
        direction,
        locale: localeOf(root),
      });
      // The rows slide out from under the wash, so it leaves with them and comes back with the pointer's next move.
      plate.hide();
      void reorder(rows, () => body.append(...sorted));
    },
    { signal },
  );
  return combine([() => controller.abort(), plate.destroy]);
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior = { selector: '.cz-table-scroll', attach: table };
