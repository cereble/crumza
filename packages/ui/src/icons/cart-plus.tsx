import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Cart plus. */
export function CartPlusIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cart-plus">
      <g data-part="item" opacity="0">
        <path
          data-fill="always"
          stroke="none"
          d="M9 1.3h.8c1.06 0 1.4.34 1.4 1.4v.8c0 1.06-.34 1.4-1.4 1.4H9c-1.06 0-1.4-.34-1.4-1.4v-.8c0-1.06.34-1.4 1.4-1.4Z"
        />
      </g>
      <g data-part="trolley">
        <path d="M3.24 3.37C4.6 3.37 5.02 4.04 5.5 6.35" />
        <path
          data-fill="surface"
          d="M5.5 6.35H18.4C20.83 6.44 21.3 7.18 20.85 9.38L20.12 12.9C19.6 15.41 18.65 16.34 15.78 16.45H11.12C8.05 16.45 7.25 15.5 6.67 12.58Z"
        />
        <circle data-fill="always" stroke="none" cx="9.11" cy="20.4" r="1.5" />
        <circle data-fill="always" stroke="none" cx="17.45" cy="20.4" r="1.5" />
      </g>
      <g data-part="plus">
        <path data-fill="cutout" d="M11.25 11.4h4.3M13.4 9.25v4.3" />
      </g>
    </AnimatedIcon>
  );
}
