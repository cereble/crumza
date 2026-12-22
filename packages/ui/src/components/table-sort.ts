import { readNumber } from '../lib/motion/effects.ts';

/*
 * What the table's plain HTML behaviour and its React component share: which rows answer the pointer, and how rows are
 * sorted, so both put them in the same order: numbers read as the page writes them, words compared in the page's
 * language, and blank cells last whichever way the column turns. Pure, so its tests run without a browser.
 */

/**
 * The rows that react to the pointer: only those that act, holding a link, a button or a field, or marked
 * `data-interactive`. A row of data stays still under the pointer and under a press, so it never reads as something to
 * click.
 */
export const ACTING =
  'tbody tr:is([data-interactive], :has(a[href], button, [role="button"], input, select, textarea))';

export type SortDirection = 'ascending' | 'descending';

/** What a cell sorts by. */
export interface SortCell {
  /** The cell's text, as people read it. */
  readonly text: string;
  /**
   * Its `data-value`: a key written for machines, which wins over the text. A plain number (`1240.5`) in a column of
   * numbers, whatever the page's language; any text elsewhere, such as a date written `2026-03-01`.
   */
  readonly value?: string | null | undefined;
}

export interface SortOptions {
  /** Compare the cells as numbers, for a column of figures. Default: false. */
  readonly numeric?: boolean;
  readonly direction: SortDirection;
  /** The language the cells are written in, such as `de`: its decimal mark and its order for words. */
  readonly locale?: string | undefined;
}

/** The order a sort button turns to: descending after ascending, and ascending from anything else. */
export const nextDirection = (current: string | null | undefined): SortDirection =>
  current === 'ascending' ? 'descending' : 'ascending';

/** A cell's key: a number, words, or null for a blank, which never counts as zero. */
function keyOf(cell: SortCell, numeric: boolean, locale: string | undefined): number | string | null {
  const machine = cell.value !== undefined && cell.value !== null;
  const raw = (machine ? String(cell.value) : cell.text).trim();
  if (raw === '') return null;
  if (!numeric) return raw;
  const number = machine ? Number(raw) : readNumber(raw, locale);
  return Number.isFinite(number) ? number : null;
}

/** The rows in their new order. Rows that compare equal keep the order they had. */
export function sortRows<T>(rows: readonly T[], cellOf: (row: T) => SortCell, options: SortOptions): T[] {
  const { numeric = false, direction, locale } = options;
  const words = new Intl.Collator(locale, { numeric: true });
  const way = direction === 'ascending' ? 1 : -1;
  const keyed = rows.map((row, index) => ({ row, index, key: keyOf(cellOf(row), numeric, locale) }));
  keyed.sort((a, b) => {
    if (a.key === null || b.key === null) return a.key === b.key ? a.index - b.index : a.key === null ? 1 : -1;
    const order =
      typeof a.key === 'number' && typeof b.key === 'number'
        ? a.key - b.key
        : words.compare(String(a.key), String(b.key));
    return way * order || a.index - b.index;
  });
  return keyed.map(({ row }) => row);
}
