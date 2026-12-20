'use client';

import {
  type ComponentProps,
  type ReactElement,
  type ReactNode,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { localeOf } from '../lib/dom.ts';
import { countTo } from '../lib/motion/effects.ts';
import { calm } from '../lib/motion/env.ts';
import { cx, useMergedRef } from '../lib/react.ts';
import type { BadgeTone } from './badge.tsx';
import { formatStat } from './stat-format.ts';

export interface StatChange {
  /** How far the number moved, such as 12%. */
  readonly text: ReactNode;
  /** Says whether the change is good or bad. Default: primary. */
  readonly tone?: BadgeTone;
  /** Which way the number went: the arrow points up, or down, and the word from `labels` says so. Default: up. */
  readonly trend?: 'up' | 'down';
}

/** The words a stat reads out, in the page's language. */
export interface StatLabels {
  /** Read before a change that went up, such as Up. */
  readonly up: string;
  /** Read before a change that went down, such as Down. */
  readonly down: string;
}

/** What every stat takes. */
export interface StatOwnProps extends ComponentProps<'div'> {
  /** What the number is. */
  readonly label?: ReactNode;
  /** The number. It counts up from zero the first time it comes into view, and on from there when it changes. */
  readonly value: number;
  /** Written before the number, such as $. */
  readonly prefix?: string;
  /** Written after the number, such as %. */
  readonly suffix?: string;
  /** Decimal places, 0 to 20. Default: 0. */
  readonly places?: number;
  /** The change beside the number: a badge whose tone says good or bad, its arrow pointing the way it went. */
  readonly change?: StatChange;
  /** Points for the line under the number, oldest first. It draws itself in with the count. */
  readonly trend?: readonly number[];
  /**
   * The language the number is written in, such as de. Default: the nearest `lang` on the page, read once the stat is
   * on it. Give it where the server renders the stat, so the first number is written the page's way; without it the
   * server writes the number plainly, such as 48210.
   */
  readonly locale?: string;
  /** The words for the change's direction, read before its text: `{ up, down }`. Needed with change. */
  readonly labels?: StatLabels;
}

/** A stat's props: with `change`, `labels` says which way it went in words. */
export type StatProps = StatOwnProps & ({ readonly change?: undefined } | { readonly labels: StatLabels });

/** What a stat can only learn from the page it is on. */
interface Page {
  /** The nearest lang, when Intl knows it. */
  readonly locale: string | undefined;
  /** Motion is on, so the number counts rather than landing at once. */
  readonly moving: boolean;
}

/** The line through the points in a 100 by 36 box, highest at the top, and the area under it. */
function spark(points: readonly number[]): { readonly line: string; readonly area: string } | null {
  const finite = points.filter((point) => Number.isFinite(point));
  if (finite.length < 2) return null;
  const low = Math.min(...finite);
  const range = Math.max(...finite) - low;
  const round = (n: number): number => Math.round(n * 100) / 100;
  const line = finite
    .map((point, i) => {
      const x = round((i / (finite.length - 1)) * 100);
      const y = round(range === 0 ? 18 : 30 - ((point - low) / range) * 24);
      return `${i === 0 ? 'M' : 'L'}${x} ${y}`;
    })
    .join(' ');
  return { line, area: `${line} L100 36 L0 36 Z` };
}

/**
 * A number that leads a dashboard. It counts up the first time it comes into view, its change sits beside it, and
 * its line draws itself in. The real number is in the markup from the first render, on the server too; while the
 * count waits at zero, the digits are hidden from assistive technology and the real number stands in for them.
 */
export function Stat({
  label,
  value,
  prefix = '',
  suffix = '',
  places = 0,
  change,
  trend,
  locale,
  labels,
  className,
  ref,
  ...props
}: StatProps): ReactElement {
  const own = useRef<HTMLDivElement>(null);
  const number = useRef<HTMLSpanElement>(null);
  const [page, setPage] = useState<Page | null>(null);
  // Read as the stat reaches the page, before it paints: what the server could not know.
  const read = useCallback((element: HTMLDivElement | null) => {
    if (element) setPage({ locale: localeOf(element), moving: !calm(element) });
  }, []);
  const merged = useMergedRef(own, ref, read);
  const [shown, setShown] = useState(false);
  // The number on screen, so a new value counts on from it.
  const at = useRef(0);
  // Until the page is known the number is written plainly, the same on the server and in the first render here.
  const language = locale ?? (page ? page.locale : null);
  const format = useCallback(
    (n: number): string => formatStat(n, { prefix, suffix, places, locale: language }),
    [prefix, suffix, places, language],
  );
  const counts = page?.moving === true && Number.isFinite(value);
  // Waiting at zero for the stat to come into view, the digits are hidden and the real number stands in for them.
  const waiting = counts && !shown;

  useEffect(() => {
    const root = own.current;
    if (!root) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        setShown(true);
      },
      { threshold: 0.5 },
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  // While it counts, the count owns the digits: zero until it comes into view, then on from where it is to the value.
  useLayoutEffect(() => {
    const element = number.current;
    if (!counts || !element) return;
    if (!shown) {
      at.current = 0;
      element.textContent = format(0);
      return;
    }
    element.textContent = format(at.current);
    return countTo(element, value, {
      from: at.current,
      format: (n) => {
        at.current = n;
        return format(n);
      },
    });
  }, [counts, shown, value, format]);

  const line = trend ? spark(trend) : null;
  return (
    <div {...props} ref={merged} className={cx('cz-stat', className)} data-shown={shown ? '' : undefined}>
      {label === undefined ? null : <span className="cz-stat-label">{label}</span>}
      <div className="cz-stat-row">
        {waiting ? <span className="cz-sr">{format(value)}</span> : null}
        <span ref={number} className="cz-stat-value" aria-hidden={waiting || undefined}>
          {format(value)}
        </span>
        {change ? (
          <span className="cz-badge cz-stat-delta" data-tone={change.tone} data-trend={change.trend}>
            <svg className="cz-icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 19V5M6 11l6-6 6 6" />
            </svg>
            <span className="cz-sr">{`${(change.trend === 'down' ? labels?.down : labels?.up) ?? ''} `}</span>
            {change.text}
          </span>
        ) : null}
      </div>
      {line ? (
        <svg className="cz-spark" viewBox="0 0 100 36" preserveAspectRatio="none" aria-hidden="true">
          <path className="cz-spark-area" d={line.area} />
          <path className="cz-spark-line" pathLength={1} d={line.line} />
        </svg>
      ) : null}
    </div>
  );
}
