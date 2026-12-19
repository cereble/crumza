import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Lasso. */
export function LassoIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="lasso">
      <g data-part="coil">
        <path
          data-fill="ink"
          d="M7.08 14.63C4.72 13.73 3.4 12.17 3.4 9.98C3.4 6.6 7.35 4.3 12.84 4.3C17.74 4.3 20.6 6.33 20.6 9.65C20.6 13.61 17.15 16.08 11.91 16.44"
        />
        <path
          data-fill="solid"
          d="M9.15 13.95C10.82 13.95 11.7 14.83 11.7 16.5C11.7 18.17 10.82 19.05 9.15 19.05C7.48 19.05 6.6 18.17 6.6 16.5C6.6 14.83 7.48 13.95 9.15 13.95Z"
        />
      </g>
      <path data-part="whip" data-fill="ink" d="M6.72 17.91C5.03 18.42 4.57 19.54 5.48 21.04" />
      <path data-part="selection" opacity="0" d="M8.57 9.99l.93.89q.53.5 1.05-.05l2.5-2.68" />
    </AnimatedIcon>
  );
}
