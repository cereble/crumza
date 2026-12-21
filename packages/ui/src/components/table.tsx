'use client';

import {
  Children,
  type ComponentProps,
  isValidElement,
  type ReactElement,
  type ReactNode,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { localeOf } from '../lib/dom.ts';
import { animate } from '../lib/motion/animate.ts';
import { type Glide, glide } from '../lib/motion/glide.ts';
import { SPRING, springEasing } from '../lib/motion/spring.ts';
import { cx, useMergedRef } from '../lib/react.ts';
import { nextDirection, type SortCell, type SortDirection, sortRows } from './table-sort.ts';

// Only a row that acts reacts: one holding a link, a button or a field, or one marked data-interactive. A row of data
// stays still under the pointer and under a press, so it never reads as something to click.
const ACTING = 'tbody tr:is([data-interactive], :has(a[href], button, [role="button"], input, select, textarea))';

export interface TableColumn {
  /** The header's words. */
  readonly label: ReactNode;
  /**
   * Start for words; end for numbers, which also sort as numbers. Give the column's cells `data-num` too, so they
   * line up under it. Default: start.
   */
  readonly align?: 'start' | 'end';
  /** A button in the header sorts the rows by this column; pressing it again turns the order round. Default: false. */
  readonly sort?: boolean;
}

export interface TableProps extends ComponentProps<'div'> {
  /** The columns in order: each one's label, alignment and sort. */
  readonly columns: readonly TableColumn[];
  /** Alternate rows carry a tone. Default: true. */
  readonly striped?: boolean;
  /** Words above the table that name it, in a `<caption>`. Give it `className="cz-sr"` to name it out of sight. */
  readonly caption?: ReactNode;
  /** The table's name for assistive technology when it has no caption, such as Invoices. */
  readonly label?: string;
}

interface Sort {
  readonly column: number;
  readonly direction: SortDirection;
  /** The page's language when the sort was asked for, which numbers and words are read in. */
  readonly locale: string | undefined;
  /**
   * The words each row's cell in the column shows on the page, by the row's key: what a component in the cell
   * renders, which its JSX does not hold. Read when the sort is asked for, and again whenever the rows change.
   */
  readonly shown: ReadonlyMap<string, string>;
}

interface ElementProps {
  readonly children?: ReactNode;
  readonly 'data-value'?: unknown;
}

/** The words a piece of JSX shows. */
function textOf(node: ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number' || typeof node === 'bigint') return String(node);
  if (Array.isArray(node)) return node.map(textOf).join('');
  if (isValidElement<ElementProps>(node)) return textOf(node.props.children);
  return '';
}

/** A row's key, as `Children.toArray` gives every element one. */
const keyOf = (row: ReactNode): string => (isValidElement(row) ? String(row.key) : '');

/**
 * What a row sorts by in a column: its cell's `data-value`, or else the words the cell shows on the page, or, for a
 * row not drawn yet, the words in its JSX.
 */
function cellOf(row: ReactNode, column: number, shown: ReadonlyMap<string, string>): SortCell {
  if (!isValidElement<ElementProps>(row)) return { text: '' };
  const cell = Children.toArray(row.props.children)[column];
  if (!isValidElement<ElementProps>(cell)) return { text: '' };
  const value = cell.props['data-value'];
  return {
    text: shown.get(keyOf(row)) ?? textOf(cell.props.children),
    value: value === undefined || value === null ? undefined : String(value),
  };
}

/** The words each drawn row's cell in `column` shows, by the row's key, the rows read in the order they were drawn. */
function shownIn(body: HTMLTableSectionElement | null, keys: readonly string[], column: number): Map<string, string> {
  const texts = new Map<string, string>();
  const drawn = body?.rows ?? [];
  keys.forEach((key, i) => {
    const text = drawn[i]?.cells[column]?.textContent;
    if (text !== undefined && text !== null) texts.set(key, text);
  });
  return texts;
}

const sameWords = (a: ReadonlyMap<string, string>, b: ReadonlyMap<string, string>): boolean =>
  a.size === b.size && [...a].every(([key, text]) => b.get(key) === text);

/**
 * Rows of data with no rules between them. One wash glides over a row that acts, under the pointer; a column's sort
 * button sorts the rows by the words their cells show, a component's words too, numbers read in the page's language
 * and blank cells last, and they slide to their new places, or land at once when the sort came from the keyboard.
 * While the table is wider or taller than its box, the box takes keyboard focus so the arrow keys scroll it. The rows
 * are `<tr>` children with `<td>` cells.
 */
export function Table({
  columns,
  striped = true,
  caption,
  label,
  className,
  children,
  ref,
  ...props
}: TableProps): ReactElement {
  const own = useRef<HTMLDivElement>(null);
  const merged = useMergedRef(own, ref);
  const body = useRef<HTMLTableSectionElement>(null);
  const captionId = useId();
  const [sort, setSort] = useState<Sort | null>(null);
  const [scrolls, setScrolls] = useState(false);
  // Where each row stood before a sort, so it can slide from there to its new place.
  const moving = useRef<{ readonly rows: HTMLTableRowElement[]; readonly tops: number[] } | null>(null);
  const wash = useRef<Glide | null>(null);

  useEffect(() => {
    const root = own.current;
    if (!root) return;
    const plate = glide(root, { items: ACTING, className: 'cz-glide-over' });
    wash.current = plate;
    // Over a row of data the wash leaves, rather than staying on the last row that acts.
    const leave = (event: PointerEvent): void => {
      const row = event.target instanceof Element ? event.target.closest('tbody tr') : null;
      if (event.pointerType !== 'touch' && row && !row.matches(ACTING)) plate.hide();
    };
    root.addEventListener('pointerover', leave);
    // Whether the table is wider or taller than its box, which makes the box a place for the keyboard to scroll.
    const sizes =
      typeof ResizeObserver === 'undefined'
        ? null
        : new ResizeObserver(() =>
            setScrolls(root.scrollWidth - root.clientWidth > 1 || root.scrollHeight - root.clientHeight > 1),
          );
    sizes?.observe(root);
    const table = root.querySelector('table');
    if (table) sizes?.observe(table);
    return () => {
      root.removeEventListener('pointerover', leave);
      sizes?.disconnect();
      plate.destroy();
      wash.current = null;
    };
  }, []);

  // Once React has put the rows in their new order, each slides from where it stood.
  useLayoutEffect(() => {
    const moved = moving.current;
    moving.current = null;
    if (!moved) return;
    const spring = springEasing(SPRING.smooth);
    moved.rows.forEach((row, i) => {
      const dy = (moved.tops[i] ?? 0) - row.getBoundingClientRect().top;
      if (Math.abs(dy) > 0.5) void animate(row, { translate: [`0 ${dy}px`, '0 0'] }, spring);
    });
  });

  const all = Children.toArray(children);
  const rows = sort
    ? sortRows(all, (row) => cellOf(row, sort.column, sort.shown), {
        numeric: columns[sort.column]?.align === 'end',
        direction: sort.direction,
        locale: sort.locale,
      })
    : all;
  const keys = rows.map(keyOf);
  // The rows' keys in the order they were last drawn, so a row on the page can be told by its key.
  const drawnKeys = useRef<readonly string[]>([]);
  useLayoutEffect(() => {
    drawnKeys.current = keys;
  });
  // While sorted, the words the cells show are read again whenever the rows change on the page, so a component that
  // renders new words moves its row to where they sort.
  const sortedColumn = sort?.column ?? -1;
  useEffect(() => {
    const tbody = body.current;
    if (sortedColumn < 0 || !tbody) return;
    const watch = new MutationObserver(() => {
      const now = shownIn(tbody, drawnKeys.current, sortedColumn);
      setSort((last) =>
        last && last.column === sortedColumn && !sameWords(last.shown, now) ? { ...last, shown: now } : last,
      );
    });
    watch.observe(tbody, { subtree: true, childList: true, characterData: true });
    return () => watch.disconnect();
  }, [sortedColumn]);

  // A sort from the keyboard (a click with no pointer behind it) lands at once, as every keyboard change does.
  const sortBy = (column: number, keyboard: boolean): void => {
    const direction = sort?.column === column ? nextDirection(sort.direction) : 'ascending';
    const current = [...(body.current?.rows ?? [])];
    moving.current = keyboard ? null : { rows: current, tops: current.map((row) => row.getBoundingClientRect().top) };
    // The rows slide out from under the wash, so it leaves with them and comes back with the pointer's next move.
    wash.current?.hide();
    setSort({
      column,
      direction,
      locale: own.current ? localeOf(own.current) : undefined,
      shown: shownIn(body.current, drawnKeys.current, column),
    });
  };

  // While it scrolls, the box is a stop for the keyboard, and a region named after the table when the table has a name.
  const name =
    caption !== undefined ? { 'aria-labelledby': captionId } : label !== undefined ? { 'aria-label': label } : null;
  const region = scrolls ? { tabIndex: 0, ...(name ? { role: 'region', ...name } : null) } : null;
  return (
    <div {...region} {...props} ref={merged} className={cx('cz-table-scroll', className)}>
      <table className="cz-table" data-striped={striped ? undefined : 'false'} aria-label={label}>
        {caption === undefined ? null : <caption id={captionId}>{caption}</caption>}
        <thead>
          <tr>
            {columns.map((column, index) => (
              <th
                key={index}
                data-num={column.align === 'end' ? '' : undefined}
                aria-sort={sort?.column === index ? sort.direction : undefined}
              >
                {column.sort ? (
                  <button
                    type="button"
                    className="cz-table-sort"
                    onClick={(event) => sortBy(index, event.detail === 0)}
                  >
                    {column.label}
                    <svg className="cz-icon" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </button>
                ) : (
                  column.label
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody ref={body}>{rows}</tbody>
      </table>
    </div>
  );
}
