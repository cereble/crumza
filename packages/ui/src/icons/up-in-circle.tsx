import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Up in circle. */
export function UpInCircleIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="up-in-circle">
      <g data-part="ring">
        <circle data-fill="solid" cx="12" cy="12" r="9.25" />
        <g data-part="point">
          <path
            data-fill="cutout"
            d="M15.76 11.66Q14.39 10.08 12.91 8.55C12.25 7.86 11.75 7.86 11.09 8.55Q9.61 10.08 8.24 11.66"
          />
          <g data-part="shaft">
            <path data-fill="cutout" d="M12 8.12V16.34" />
          </g>
        </g>
        <g data-part="tail" opacity="0">
          <g data-part="left">
            <path data-fill="cutout" d="M12 11.5C11.8 11.71 11.72 12.04 11.74 12.51Q11.81 14.64 12 16.72" />
          </g>
          <g data-part="right">
            <path data-fill="cutout" d="M12 11.5C12.2 11.71 12.28 12.04 12.26 12.51Q12.19 14.64 12 16.72" />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}
