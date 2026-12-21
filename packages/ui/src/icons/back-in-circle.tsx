import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Back in circle. */
export function BackInCircleIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="back-in-circle">
      <g data-part="ring">
        <circle data-fill="solid" cx="12" cy="12" r="9.25" />
        <g data-part="point">
          <path
            data-fill="cutout"
            d="M11.66 8.24Q10.08 9.61 8.55 11.09C7.86 11.75 7.86 12.25 8.55 12.91Q10.08 14.39 11.66 15.76"
          />
          <g data-part="shaft">
            <path data-fill="cutout" d="M8.12 12H16.34" />
          </g>
        </g>
        <g data-part="tail" opacity="0">
          <g data-part="upper">
            <path data-fill="cutout" d="M11.5 12C11.71 11.8 12.04 11.72 12.51 11.74Q14.64 11.81 16.72 12" />
          </g>
          <g data-part="lower">
            <path data-fill="cutout" d="M11.5 12C11.71 12.2 12.04 12.28 12.51 12.26Q14.64 12.19 16.72 12" />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}
