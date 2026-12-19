import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Droplet. */
export function DropletIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="droplet">
      <path
        data-part="water"
        data-fill="solid"
        d="M10.52 3.68C11.47 2.32 12.53 2.32 13.48 3.68C15.92 7.17 19.1 9.72 19.1 14.07C19.1 18.53 16.46 21.17 12 21.17C7.54 21.17 4.9 18.53 4.9 14.07C4.9 9.72 8.08 7.17 10.52 3.68Z"
      />
      <path data-part="reflection" data-fill="cutout" d="M8.92 13.1C8.58 15.11 9.54 16.73 11.28 17.13" />
    </AnimatedIcon>
  );
}

/** Water ripple. */
export function DropletIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="droplet-2">
      <path
        data-part="drop"
        data-fill="solid"
        d="M10.93 3.53C11.61 2.65 12.39 2.65 13.07 3.53C14.21 5.08 15.24 6.72 15.24 8.02C15.24 10.22 14.14 11.28 12 11.28C9.86 11.28 8.76 10.22 8.76 8.02C8.76 6.72 9.79 5.08 10.93 3.53Z"
      />
      <path data-part="surface" d="M8.55 16.48C9.14 17.21 10.28 17.44 12 17.44C13.72 17.44 14.86 17.21 15.45 16.48" />
      <path data-part="left" d="M5.51 13.62C4.34 14.46 3.74 15.32 3.74 16.73C3.74 19.44 6.26 21.23 10 21.23H14" />
      <path
        data-part="right"
        d="M18.49 13.62C19.66 14.46 20.26 15.32 20.26 16.73C20.26 19.44 17.74 21.23 14 21.23H10"
      />
    </AnimatedIcon>
  );
}

/** Drops. */
export function DropletIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="droplet-3">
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
