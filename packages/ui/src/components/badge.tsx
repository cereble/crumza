import type { ComponentProps, ReactElement } from 'react';
import { cx } from '../lib/react.ts';

export type BadgeTone = 'primary' | 'neutral' | 'success' | 'warning' | 'danger' | 'info';

export interface BadgeProps extends ComponentProps<'span'> {
  /** Soft for most labels, solid when it must stand out. Default: soft. */
  readonly variant?: 'soft' | 'solid';
  /** Default: primary. */
  readonly tone?: BadgeTone;
}

/** A short status in a word or two. A new badge pops in. */
export function Badge({ variant, tone, className, ...props }: BadgeProps): ReactElement {
  return <span {...props} className={cx('cz-badge', className)} data-variant={variant} data-tone={tone} />;
}
