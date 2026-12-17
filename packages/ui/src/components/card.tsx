'use client';

import type { ComponentProps, ElementType, ReactElement, Ref } from 'react';
import { spotlight } from '../lib/motion/effects.ts';
import { cx, useMergedRef } from '../lib/react.ts';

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
  readonly ref?: Ref<HTMLElement> | undefined;
}

// A card that is a link or a button gets a light that follows the pointer, wired on the card itself and undone
// when it leaves the page. A plain card has nothing to light.
const light = (element: HTMLElement | null): (() => void) | undefined =>
  element?.matches('a, button') ? spotlight('a.cz-card, button.cz-card', element) : undefined;

/** Groups related content on a step of tone, with no line and no lift. */
export function Card<T extends ElementType = 'div'>(props: CardProps<T>): ReactElement {
  const { render: Element = 'div', className, ref, ...rest } = props as CardOwnProps;
  const merged = useMergedRef<HTMLElement>(light, ref);
  return <Element {...rest} ref={merged} className={cx('cz-card', className)} />;
}
