import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Minus in circle. */
export function MinusInCircleIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="minus-in-circle">
      <g data-part="button">
        <circle data-fill="solid" cx="12" cy="12" r="9.25" />
        <path data-part="bar" data-fill="cutout" d="M7.6 12H16.4" />
        <circle
          data-part="left"
          data-fill="hole"
          opacity="0"
          stroke="none"
          fill="currentColor"
          cx="8.04"
          cy="14.39"
          r="1.27"
        />
        <circle
          data-part="middle"
          data-fill="hole"
          opacity="0"
          stroke="none"
          fill="currentColor"
          cx="12"
          cy="14.39"
          r="1.27"
        />
        <circle
          data-part="right"
          data-fill="hole"
          opacity="0"
          stroke="none"
          fill="currentColor"
          cx="15.96"
          cy="14.39"
          r="1.27"
        />
      </g>
    </AnimatedIcon>
  );
}
