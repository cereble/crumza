import type { ComponentProps, ReactElement } from 'react';
import { cx } from '../lib/react.ts';

export interface SkeletonProps extends ComponentProps<'span'> {}

/**
 * A tinted block that stands in for content while it loads, with a slow light passing over. Size it with `style`,
 * and hide the placeholders from screen readers where they stand in for words.
 */
export function Skeleton({ className, ...props }: SkeletonProps): ReactElement {
  return <span {...props} className={cx('cz-skeleton', className)} />;
}
