import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Water ripple. */
export function WaterRippleIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="water-ripple">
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
