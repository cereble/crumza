import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Drops. */
export function DropsIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="drops">
      <g data-part="pool">
        <path
          data-fill="solid"
          d="M11.02 7.98C12.01 8.23 12.49 9.24 13.21 11.00 14.15 13.33 14.46 15.25 14.00 17.08 13.25 20.10 10.82 21.44 7.85 20.70 4.88 19.96 3.35 17.63 4.11 14.62 4.56 12.78 5.74 11.24 7.67 9.62 9.12 8.40 10.03 7.73 11.02 7.98Z"
        />
      </g>
      <g data-part="glint">
        <path data-fill="cutout" d="M6.85 15.79C6.9 17 7.71 17.94 9.03 18" />
      </g>
      <g data-part="first">
        <path
          data-fill="solid"
          d="M20.04 14.28C20.50 14.36 20.76 14.81 21.14 15.59 21.65 16.64 21.86 17.51 21.71 18.36 21.46 19.78 20.38 20.47 18.99 20.22 17.60 19.98 16.83 18.96 17.08 17.55 17.23 16.69 17.72 15.94 18.55 15.14 19.18 14.53 19.58 14.19 20.04 14.28Z"
        />
      </g>
      <g data-part="second">
        <path
          data-fill="solid"
          d="M3.54 2.38C3.97 2.28 4.36 2.58 4.98 3.12 5.81 3.84 6.31 4.52 6.49 5.32 6.80 6.64 6.12 7.64 4.82 7.94 3.52 8.24 2.47 7.64 2.17 6.32 1.98 5.52 2.13 4.69 2.56 3.68 2.89 2.92 3.10 2.48 3.54 2.38Z"
        />
      </g>
    </AnimatedIcon>
  );
}
