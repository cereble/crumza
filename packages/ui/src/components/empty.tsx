import type { ComponentProps, ReactElement, ReactNode } from 'react';
import { cx } from '../lib/react.ts';

export interface EmptyProps extends Omit<ComponentProps<'div'>, 'title'> {
  /** A picture of what is missing, usually an icon. */
  readonly icon?: ReactNode;
  /** What is missing, in a few words. */
  readonly title?: ReactNode;
  /** Why, and what would fill it. */
  readonly text?: ReactNode;
  /** What to do next: a button or two. */
  readonly actions?: ReactNode;
}

/** Says what is missing and what to do next. Its parts rise in one after another when it appears. */
export function Empty({ icon, title, text, actions, className, children, ...props }: EmptyProps): ReactElement {
  return (
    <div {...props} className={cx('cz-empty', className)}>
      {icon ? <span className="cz-empty-icon">{icon}</span> : null}
      {title ? <span className="cz-empty-title">{title}</span> : null}
      {text ? <span className="cz-empty-text">{text}</span> : null}
      {actions ? <div className="cz-empty-actions">{actions}</div> : null}
      {children}
    </div>
  );
}
