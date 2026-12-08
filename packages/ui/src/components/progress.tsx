import type { ComponentProps, CSSProperties, ReactElement } from 'react';
import { cx } from '../lib/react.ts';

export interface ProgressProps extends ComponentProps<'div'> {
  /** How far along, from 0 to 100. Leave it out while the end is unknown. */
  readonly value?: number;
  /** What is loading, read out to screen readers. */
  readonly label?: string;
}

/**
 * How far along something is. The bar moves on a spring and turns to success at 100; without a value, it slides
 * across while the end is unknown.
 */
export function Progress({
  value,
  label,
  className,
  style,
  'aria-label': ariaLabel,
  ...props
}: ProgressProps): ReactElement {
  const now = value === undefined || !Number.isFinite(value) ? undefined : Math.min(100, Math.max(0, value));
  return (
    <div
      {...props}
      className={cx('cz-progress', className)}
      role="progressbar"
      aria-label={label ?? ariaLabel}
      aria-valuenow={now}
      aria-valuemin={now === undefined ? undefined : 0}
      aria-valuemax={now === undefined ? undefined : 100}
      data-indeterminate={now === undefined ? '' : undefined}
      data-done={now === 100 ? '' : undefined}
      style={now === undefined ? style : ({ ...style, '--cz-value': now / 100 } as CSSProperties)}
    >
      <i />
    </div>
  );
}
