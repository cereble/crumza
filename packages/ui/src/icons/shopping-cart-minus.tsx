import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Shopping cart minus. */
export function ShoppingCartMinusIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="shopping-cart-minus">
      <g data-part="cart">
        <path
          data-fill="surface"
          d="M5.68 8.56H18.97C20.87 8.56 21.4 9.22 20.99 11.08L20.62 12.76C19.99 15.62 19.13 16.31 16.2 16.31H10.9C7.96 16.31 7.08 15.59 6.5 12.71Z"
        />
        <path d="M2.8 3.55C4.3 3.55 4.75 3.86 5.08 5.53L5.68 8.56" />
        <circle data-fill="always" stroke="none" cx="8.8" cy="20.55" r="1.58" />
        <circle data-fill="always" stroke="none" cx="17.66" cy="20.55" r="1.58" />
      </g>
      <g data-part="minus">
        <path
          data-fill="surface"
          stroke="none"
          d="M8.42 12.43C8.42 10.78 9.15 10.05 10.8 10.05H16.2C17.85 10.05 18.58 10.78 18.58 12.43C18.58 14.08 17.85 14.81 16.2 14.81H10.8C9.15 14.81 8.42 14.08 8.42 12.43Z"
        />
        <path data-fill="cutout" d="M10.8 12.43H16.2" />
      </g>
    </AnimatedIcon>
  );
}
