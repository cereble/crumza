import type { ComponentProps, ElementType, ReactElement } from 'react';
import { cx } from '../lib/react.ts';

export interface LinkProps extends ComponentProps<'a'> {
  /** The router's link component, drawn in place of the anchor with the same props. Default: a. */
  readonly render?: ElementType;
}

/** Goes somewhere. On hover its line sweeps in from the inline start and leaves toward the end. */
export function Link({ render: Anchor = 'a', className, ...props }: LinkProps): ReactElement {
  return <Anchor {...props} className={cx('cz-link', className)} />;
}
