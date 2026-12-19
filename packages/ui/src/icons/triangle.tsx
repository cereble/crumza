import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Triangle. */
export function TriangleIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="triangle">
      <path
        data-part="frame"
        data-fill="solid"
        d="M9.56 5.576C11.041 3.011 12.959 3.011 14.44 5.576L20.342 15.799C21.823 18.364 20.864 20.025 17.902 20.025L6.098 20.025C3.136 20.025 2.177 18.364 3.658 15.799Z"
      />
      <circle
        data-part="ball"
        data-fill="hole"
        stroke="none"
        fill="currentColor"
        opacity="0"
        cx="12"
        cy="13.8"
        r="1.94"
      />
    </AnimatedIcon>
  );
}
