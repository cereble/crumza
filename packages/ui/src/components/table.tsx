'use client';

import {
  Children,
  type ComponentProps,
  isValidElement,
  type ReactElement,
  type ReactNode,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { animate } from '../lib/motion/animate.ts';
import { type Glide, glide } from '../lib/motion/glide.ts';
import { SPRING, springEasing } from '../lib/motion/spring.ts';
import { cx, useMergedRef } from '../lib/react.ts';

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
}

interface Sort {
  readonly column: number;
  readonly direction: 'ascending' | 'descending';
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

/** What a row sorts by in a column: its cell's `data-value`, or else the cell's text. */
function sortValue(row: ReactNode, column: number): string {
  if (!isValidElement<ElementProps>(row)) return '';
  const cell = Children.toArray(row.props.children)[column];
  if (!isValidElement<ElementProps>(cell)) return '';
  const value = cell.props['data-value'];
  return value === undefined || value === null ? textOf(cell.props.children).trim() : String(value);
}

const numberOf = (text: string): number => Number.parseFloat(text.replace(/[^\d.-]/g, '')) || 0;

/**
 * Rows of data with no rules between them. One wash glides over a row that acts, under the pointer; a column's sort button
 * sorts the rows, and they slide to their new places. The rows are `<tr>` children with `<td>` cells.
 */
export function Table({ columns, striped = true, className, children, ref, ...props }: TableProps): ReactElement {
  const own = useRef<HTMLDivElement>(null);
  const merged = useMergedRef(own, ref);
  const body = useRef<HTMLTableSectionElement>(null);
  const [sort, setSort] = useState<Sort | null>(null);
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
    return () => {
      root.removeEventListener('pointerover', leave);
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

  const rows = Children.toArray(children);
  if (sort) {
    const numeric = columns[sort.column]?.align === 'end';
    const way = sort.direction === 'ascending' ? 1 : -1;
    rows.sort((a, b) => {
      const x = sortValue(a, sort.column);
      const y = sortValue(b, sort.column);
      return way * (numeric ? numberOf(x) - numberOf(y) : x.localeCompare(y));
    });
  }

  const sortBy = (column: number): void => {
    const direction = sort?.column === column && sort.direction === 'ascending' ? 'descending' : 'ascending';
    const current = [...(body.current?.rows ?? [])];
    moving.current = { rows: current, tops: current.map((row) => row.getBoundingClientRect().top) };
    // The rows slide out from under the wash, so it leaves with them and comes back with the pointer's next move.
    wash.current?.hide();
    setSort({ column, direction });
  };

  return (
    <div {...props} ref={merged} className={cx('cz-table-scroll', className)}>
      <table className="cz-table" data-striped={striped ? undefined : 'false'}>
        <thead>
          <tr>
            {columns.map((column, index) => (
              <th
                key={index}
                data-num={column.align === 'end' ? '' : undefined}
                aria-sort={sort?.column === index ? sort.direction : undefined}
              >
                {column.sort ? (
                  <button type="button" className="cz-table-sort" onClick={() => sortBy(index)}>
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
