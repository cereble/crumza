import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Forward in circle. */
export function ForwardInCircleIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="forward-in-circle">
      <g data-part="ring">
        <circle data-fill="solid" cx="12" cy="12" r="9.25" />
        <g data-part="point">
          <path
            data-fill="cutout"
            d="M12.34 8.24Q13.92 9.61 15.45 11.09C16.14 11.75 16.14 12.25 15.45 12.91Q13.92 14.39 12.34 15.76"
          />
          <g data-part="shaft">
            <path data-fill="cutout" d="M15.88 12H7.66" />
          </g>
        </g>
        <g data-part="tail" opacity="0">
          <g data-part="upper">
            <path data-fill="cutout" d="M12.5 12C12.29 11.8 11.96 11.72 11.49 11.74Q9.36 11.81 7.28 12" />
          </g>
          <g data-part="lower">
            <path data-fill="cutout" d="M12.5 12C12.29 12.2 11.96 12.28 11.49 12.26Q9.36 12.19 7.28 12" />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}
