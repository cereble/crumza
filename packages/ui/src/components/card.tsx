import type { ComponentProps, ElementType, ReactElement, ReactNode, Ref } from 'react';
import { cx } from '../lib/cx.ts';
import { CardLight } from './card-light.tsx';

export type CardProps<T extends ElementType = 'div'> = Omit<ComponentProps<T>, 'render'> & {
  /**
   * What the card is drawn as, taking that element's props: a div, a link (`a`, with `href`), a button, or a
   * router's link component. Links and buttons rise a little under the pointer, carry a soft light that follows it,
   * nudge their arrow and sink when pressed. Default: div.
   */
  readonly render?: T;
};

/** The props the card itself reads, whatever it is drawn as. */
interface CardOwnProps {
  readonly render?: ElementType;
  readonly className?: string | undefined;
  readonly children?: ReactNode;
  readonly ref?: Ref<HTMLElement> | undefined;
}

/**
 * Groups related content on a step of tone, with no line and no lift. A plain card is a server component; one drawn
 * as anything else brings the small client part that lights links and buttons under the pointer.
 */
export function Card<T extends ElementType = 'div'>(props: CardProps<T>): ReactElement {
  const { render: Element = 'div', className, children, ...rest } = props as CardOwnProps;
  return (
    <Element {...rest} className={cx('cz-card', className)}>
      {children}
      {Element === 'div' ? null : <CardLight />}
    </Element>
  );
}
