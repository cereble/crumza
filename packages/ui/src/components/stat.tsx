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
import { countTo } from '../lib/motion/effects.ts';
import { cx, useMergedRef } from '../lib/react.ts';
import type { BadgeTone } from './badge.tsx';

export interface StatChange {
  /** How far the number moved, such as 12%. */
  readonly text: ReactNode;
  /** Says whether the change is good or bad. Default: primary. */
  readonly tone?: BadgeTone;
  /** Which way the number went: the arrow points up, or down. Default: up. */
  readonly trend?: 'up' | 'down';
}

export interface StatProps extends ComponentProps<'div'> {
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
 * its line draws itself in.
 */
export function Stat({
  label,
  value,
  prefix = '',
  suffix = '',
  places = 0,
  change,
  trend,
  className,
  ref,
  ...props
}: StatProps): ReactElement {
  const own = useRef<HTMLDivElement>(null);
  const merged = useMergedRef(own, ref);
  const number = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(false);
  // The number on screen, so a new value counts on from it.
  const at = useRef(0);
  // Decimal places, 0 to 20 as number formatting allows; anything else reads as whole numbers.
  const decimals = Number.isFinite(places) ? Math.min(20, Math.max(0, Math.trunc(places))) : 0;
  const format = useCallback(
    (n: number): string =>
      `${prefix}${n.toLocaleString(undefined, { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}${suffix}`,
    [prefix, suffix, decimals],
  );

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

  // React writes zero; once in view the count owns the number, and it carries on from where it is to a new value.
  useLayoutEffect(() => {
    const element = number.current;
    if (!shown || !element || !Number.isFinite(value)) return;
    element.textContent = format(at.current);
    return countTo(element, value, {
      from: at.current,
      format: (n) => {
        at.current = n;
        return format(n);
      },
    });
  }, [shown, value, format]);

  const line = trend ? spark(trend) : null;
  return (
    <div {...props} ref={merged} className={cx('cz-stat', className)} data-shown={shown ? '' : undefined}>
      {label === undefined ? null : <span className="cz-stat-label">{label}</span>}
      <div className="cz-stat-row">
        <span ref={number} className="cz-stat-value">
          {format(0)}
        </span>
        {change ? (
          <span className="cz-badge cz-stat-delta" data-tone={change.tone} data-trend={change.trend}>
            <svg className="cz-icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 19V5M6 11l6-6 6 6" />
            </svg>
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
