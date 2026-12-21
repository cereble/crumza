import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Bottle. */
export function BottleIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="bottle">
      <g data-part="tilt">
        <path
          data-part="cork"
          data-fill="always"
          d="M15.34 5.16L15.83 4.02Q16.31 3.23 17.02 3.71L17.81 4.24Q18.52 4.72 17.97 5.46L17.1 6.34Z"
        />
        <g data-part="bottle">
          <path
            data-fill="solid"
            d="M14.32 5.17L17.47 7.29L15.37 10.4C14.16 12.19 16.56 13.98 15.15 16.08L12.55 19.92C11.19 21.95 10.28 21.95 8.32 20.63L5.38 18.65C3.42 17.32 3.08 16.48 4.45 14.46L7.04 10.61C8.45 8.51 11.01 10.07 12.22 8.28Z"
          />
          <path data-fill="cutout" pathLength="1" d="M6.78 11.63C9.19 13.64 12.68 13.89 14.77 16.01" />
          <path data-fill="cutout" pathLength="1" d="M4.99 14.28C7.4 16.29 10.89 16.55 12.98 18.67" />
        </g>
      </g>
      <path data-part="spray" opacity="0" pathLength="1" d="M13.82 3.04Q10.52 1.48 8.01 4.58" />
      <path data-part="drop" opacity="0" d="M5.99 6.95L5.77 7.28" />
      <path data-part="fizz" opacity="0" pathLength="1" d="M20.47 8.89Q22.21 10.18 21.15 12.52" />
    </AnimatedIcon>
  );
}
