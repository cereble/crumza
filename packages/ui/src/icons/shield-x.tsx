import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Shield x. */
export function ShieldXIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="shield-x">
      <g data-part="shield">
        <path
          data-fill="solid"
          d="M3.73 9.04C3.73 6.35 3.93 5.16 6.47 4.92C9.96 4.59 10.33 2.94 12 2.94S14.04 4.59 17.53 4.92C20.07 5.16 20.27 6.35 20.27 9.04C20.27 14.04 19.05 16.98 13.99 20.24Q12 21.56 10.01 20.24C4.95 16.98 3.73 14.04 3.73 9.04Z"
        />
        <circle
          data-part="dot"
          data-fill="hole"
          fill="currentColor"
          stroke="none"
          opacity="0"
          cx="12"
          cy="16.46"
          r="1.11"
        />
        <path data-part="fall" data-fill="cutout" d="M9.54 8.92L14.46 13.84" />
        <path data-part="rise" data-fill="cutout" d="M14.46 8.92L9.54 13.84" />
      </g>
    </AnimatedIcon>
  );
}
