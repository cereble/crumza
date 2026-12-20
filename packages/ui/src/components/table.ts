import { closest, combine } from '../lib/dom.ts';
import type { Behavior } from '../lib/enhance.ts';
import type { Disposer } from '../lib/motion/env.ts';
import { glide } from '../lib/motion/glide.ts';
import { reorder } from '../lib/motion/layout.ts';

// Only a row that acts reacts: one holding a link, a button or a field, or one marked data-interactive. A row of data
// stays still under the pointer and under a press, so it never reads as something to click.
const ACTING = 'tbody tr:is([data-interactive], :has(a[href], button, [role="button"], input, select, textarea))';

/**
 * A table in `.cz-table-scroll`: one wash glides over a row that acts, under the pointer. A `.cz-table-sort` button in a
 * header sorts by that column (as numbers when the header has `data-num`), and the rows slide to their new places.
 */
export function table(root: HTMLElement): Disposer {
  const plate = glide(root, { items: ACTING, className: 'cz-glide-over' });
  const controller = new AbortController();
  // Over a row of data the wash leaves, rather than staying on the last row that acts.
  root.addEventListener(
    'pointerover',
    (event) => {
      const row = closest(event.target, 'tbody tr');
      if (event.pointerType !== 'touch' && row && !row.matches(ACTING)) plate.hide();
    },
    { signal: controller.signal },
  );
  root.addEventListener(
    'click',
    (event) => {
      const button = closest(event.target, '.cz-table-sort');
      const cell = button?.closest('th');
      const body = root.querySelector('tbody');
      if (!button || !cell || !body) return;
      const column = [...(cell.parentElement?.children ?? [])].indexOf(cell);
      const numeric = cell.hasAttribute('data-num');
      const direction = cell.getAttribute('aria-sort') === 'ascending' ? 'descending' : 'ascending';
      for (const other of root.querySelectorAll('th[aria-sort]')) other.removeAttribute('aria-sort');
      cell.setAttribute('aria-sort', direction);
      const value = (row: HTMLTableRowElement): string => {
        const target = row.cells[column];
        return target?.dataset.value ?? target?.textContent?.trim() ?? '';
      };
      const number = (text: string): number => Number.parseFloat(text.replace(/[^\d.-]/g, '')) || 0;
      const rows = [...body.rows];
      const sorted = rows.slice().sort((a, b) => {
        const order = numeric ? number(value(a)) - number(value(b)) : value(a).localeCompare(value(b));
        return direction === 'ascending' ? order : -order;
      });
      // The rows slide out from under the wash, so it leaves with them and comes back with the pointer's next move.
      plate.hide();
      void reorder(rows, () => body.append(...sorted));
    },
    { signal: controller.signal },
  );
  return combine([() => controller.abort(), plate.destroy]);
}

/** Wires this component for `enhance()`. */
export const behavior: Behavior = { selector: '.cz-table-scroll', attach: table };
