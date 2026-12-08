import type { ComponentProps } from 'react';
import { cx } from '../lib/util.ts';

/** Starts an action. */
export function Button({ className, ...props }: ComponentProps<'button'>) {
  return <button type="button" className={cx('cz-button', className)} {...props} />;
}
