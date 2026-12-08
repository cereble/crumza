import type { ComponentProps, ReactElement } from 'react';
import { cx } from '../lib/react.ts';

export interface SpinnerProps extends ComponentProps<'svg'> {
  /** md 16 or lg 24 px. Default: md. */
  readonly size?: 'md' | 'lg';
  /** What is loading, read out to screen readers. Default: Loading. */
  readonly label?: string;
}

/** An arc that turns while something loads. It waits a moment before it shows, so quick loads never flash. */
export function Spinner({ size, label, className, 'aria-label': ariaLabel, ...props }: SpinnerProps): ReactElement {
  return (
    <svg
      {...props}
      className={cx('cz-spinner', className)}
      data-size={size}
      viewBox="0 0 24 24"
      role="status"
      aria-label={label ?? ariaLabel ?? 'Loading'}
    >
      <circle cx="12" cy="12" r="9" />
    </svg>
  );
}
