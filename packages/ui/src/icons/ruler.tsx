import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Ruler. */
export function RulerIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="ruler">
      <g data-part="straightedge">
        <path
          data-fill="solid"
          d="M4.28 13.68L13.68 4.28C15.29 2.67 16.4 2.67 18.01 4.28L19.72 5.99C21.33 7.6 21.33 8.71 19.72 10.32L10.32 19.72C8.71 21.33 7.6 21.33 5.99 19.72L4.28 18.01C2.67 16.4 2.67 15.29 4.28 13.68Z"
        />
        <path
          data-fill="cutout"
          d="M4.54 13.42L7.12 16M6.76 11.2L8.09 12.53M8.98 8.98L11.56 11.56M11.2 6.76L12.53 8.09M13.42 4.54L16 7.12"
        />
        <path
          data-fill="cutout"
          stroke="none"
          strokeLinecap="butt"
          d="M3.82 12.7L4.58 13.46M6.04 10.48L6.8 11.24M8.26 8.26L9.02 9.02M10.48 6.04L11.24 6.8M12.7 3.82L13.46 4.58"
        />
      </g>
      <path
        data-part="cursor"
        opacity="0"
        data-fill="always"
        fill="currentColor"
        stroke="none"
        d="M10.62 4.18H13.38C14.81 4.18 15.21 4.78 14.44 5.87L12.97 7.98C12.35 8.85 11.65 8.85 11.03 7.98L9.56 5.87C8.79 4.78 9.19 4.18 10.62 4.18Z"
      />
    </AnimatedIcon>
  );
}
