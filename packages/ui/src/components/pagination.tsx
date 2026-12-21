'use client';

import { type ComponentProps, type MouseEvent, useEffect, useLayoutEffect, useRef } from 'react';
import { type Glide, glide } from '../lib/motion/glide.ts';
import { cx, useControllable, useMergedRef } from '../lib/react.ts';

type Slot = number | 'gap-start' | 'gap-end';

/**
 * The places in the row: every page up to seven. Past that the first and the last page, the current one with one on
 * either side, and a gap for each run left out, so the row keeps seven places wherever the current page is.
 */
function slots(count: number, page: number): Slot[] {
  if (count <= 7) return Array.from({ length: Math.max(0, count) }, (_, i) => i + 1);
  const start = Math.min(Math.max(page - 1, 3), count - 4);
  const end = start + 2;
  return [1, start > 3 ? 'gap-start' : 2, start, start + 1, end, end < count - 2 ? 'gap-end' : count - 1, count];
}

/** The words the arrows read out, in the page's language. */
export interface PaginationLabels {
  /** Names the arrow back, such as "Previous page". */
  readonly previous: string;
  /** Names the arrow on, such as "Next page". */
  readonly next: string;
}

export interface PaginationProps extends Omit<ComponentProps<'nav'>, 'children' | 'aria-label'> {
  /** Names the row for screen readers, such as "Pages". */
  readonly 'aria-label': string;
  /** The arrows' names. */
  readonly labels: PaginationLabels;
  /** The current page, counted from 1, when the parent keeps it. */
  readonly page?: number;
  /** The page shown first, when the pagination keeps its own. Default: 1. */
  readonly defaultPage?: number;
  readonly onPageChange?: (page: number) => void;
  /** How many pages there are. Past seven, gaps fill the middle. */
  readonly count: number;
}

/**
 * Moves through pages. One plate rests on the current page and follows the pointer; the arrows step, nudge toward
 * where they go and rest at either end.
 */
export function Pagination({
  page,
  defaultPage = 1,
  onPageChange,
  count,
  labels,
  className,
  ref,
  ...props
}: PaginationProps) {
  const [current, select] = useControllable(page, defaultPage, onPageChange);
  const own = useRef<HTMLElement>(null);
  const merged = useMergedRef(own, ref);
  const plate = useRef<Glide | null>(null);

  useEffect(() => {
    const root = own.current;
    if (!root) return;
    const glider = glide(root, {
      items: '.cz-page:not([data-step])',
      selected: () => root.querySelector('[aria-current]:not([aria-current="false"])'),
      hover: true,
    });
    plate.current = glider;
    return () => {
      glider.destroy();
      plate.current = null;
    };
  }, []);
  // The plate follows the current page once React has marked it, also when the row changes around it.
  useLayoutEffect(() => {
    plate.current?.select();
  }, [current, count]);

  // One handler for both arrows, which say their way in data-step.
  const step = (event: MouseEvent<HTMLButtonElement>): void => {
    const arrow = event.currentTarget;
    const by = arrow.dataset.step === 'prev' ? -1 : 1;
    if (count < 1) return;
    const to = Math.min(Math.max(current + by, 1), count);
    if (to === current) return;
    // Disabling the arrow in hand would drop focus to the page, so the page it lands on takes it first.
    const off = by < 0 ? to <= 1 : to >= count;
    if (off && arrow === document.activeElement) {
      arrow.closest('.cz-pagination')?.querySelector<HTMLElement>(`.cz-page[data-page="${to}"]`)?.focus();
    }
    select(to);
  };

  return (
    <nav {...props} ref={merged} className={cx('cz-pagination', className)}>
      <button
        className="cz-page"
        type="button"
        data-step="prev"
        aria-label={labels.previous}
        disabled={current <= 1}
        onClick={step}
      >
        <svg className="cz-icon" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M15 6l-6 6 6 6" />
        </svg>
      </button>
      {slots(count, current).map((slot) =>
        typeof slot === 'number' ? (
          <button
            key={slot}
            className="cz-page"
            type="button"
            data-page={slot}
            aria-current={slot === current ? 'page' : undefined}
            onClick={() => select(slot)}
          >
            {slot}
          </button>
        ) : (
          <span key={slot} className="cz-page-gap" aria-hidden="true">
            …
          </span>
        ),
      )}
      <button
        className="cz-page"
        type="button"
        data-step="next"
        aria-label={labels.next}
        disabled={current >= count}
        onClick={step}
      >
        <svg className="cz-icon" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M9 6l6 6-6 6" />
        </svg>
      </button>
    </nav>
  );
}
