import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Divide. */
export function DivideIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="divide">
      <g data-part="bar">
        <path data-fill="ink" d="M4 12H20" />
      </g>
      <g data-part="numerator">
        <path data-fill="bead" d="M11 6C11 5.25 11.25 5 12 5S13 5.25 13 6 12.75 7 12 7 11 6.75 11 6Z" />
      </g>
      <g data-part="denominator">
        <path data-fill="bead" d="M11 18C11 17.25 11.25 17 12 17S13 17.25 13 18 12.75 19 12 19 11 18.75 11 18Z" />
      </g>
      <g data-part="one" opacity="0">
        <path data-fill="ink" d="M3.2 4.91C3.92 4.46 4.75 3.86 5.48 3.25Q6 2.81 6 3.52V10.32M4.2 10.32H7.65" />
      </g>
      <g data-part="two" opacity="0">
        <path
          data-fill="ink"
          d="M16.03 14.38C16.57 13.32 17.23 12.96 18.35 12.96C19.93 12.96 20.98 13.79 20.98 15.03C20.98 17.44 16.04 18.24 15.73 20.56Q15.68 20.96 16.2 20.96H21.12"
        />
      </g>
    </AnimatedIcon>
  );
}
