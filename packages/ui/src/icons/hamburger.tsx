import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Hamburger. */
export function HamburgerIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="hamburger">
      <path
        data-part="base"
        data-fill="solid"
        d="M5.19 17.12H18.81C20.08 17.12 20.55 17.48 20.16 18.72C19.66 20.33 18.43 20.85 15.78 20.85H8.22C5.57 20.85 4.34 20.33 3.84 18.72C3.45 17.48 3.92 17.12 5.19 17.12Z"
      />
      <path
        data-part="filling"
        data-fill="ink"
        d="M3.43 13.16C6.28 11.39 8.99 14.93 12 13.16S17.72 14.93 20.57 13.16"
      />
      <g data-part="bun">
        <path
          data-fill="solid"
          d="M5.39 9.27C3.77 9.27 3.23 8.69 3.66 7.01C4.48 3.91 6.36 2.71 12 2.71S19.52 3.91 20.34 7.01C20.77 8.69 20.23 9.27 18.61 9.27Z"
        />
        <path data-fill="cutout" d="M7.43 6.3l1.14-.22M11.43 5.82l1.14.24M15.43 6.08l1.14.22" />
      </g>
    </AnimatedIcon>
  );
}
