import type { ComponentProps, ReactNode } from 'react';
import { cx } from '../lib/cx.ts';

export interface BreadcrumbItem {
  /** The words shown. */
  readonly label: ReactNode;
  /** Where it leads. The last item is the current page and is never a link. */
  readonly href?: string;
}

export interface BreadcrumbsProps extends Omit<ComponentProps<'nav'>, 'children' | 'aria-label'> {
  /** Names the trail for screen readers, in the page's language, such as "Breadcrumb". */
  readonly 'aria-label': string;
  /** The trail from the top down, each a label and a link; the last one is the current page. */
  readonly items: readonly BreadcrumbItem[];
}

/** Where a page sits. Quiet links that ink on hover, small chevrons between them, and the current page in ink. */
export function Breadcrumbs({ items, className, ...props }: BreadcrumbsProps) {
  return (
    <nav {...props} className={cx('cz-breadcrumbs', className)}>
      <ol>
        {items.map((item, index) => (
          <li key={index}>
            {index === items.length - 1 ? (
              <span aria-current="page">{item.label}</span>
            ) : item.href === undefined ? (
              <span>{item.label}</span>
            ) : (
              <a href={item.href}>{item.label}</a>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
