import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Pin on ground. */
export function PinOnGroundIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="pin-on-ground">
      <path data-part="left" d="M5.72 20.05H12" />
      <path data-part="right" d="M12 20.05H18.28" />
      <g data-part="pin">
        <path d="M12 15.23V20.05" />
        <path
          data-fill="solid"
          d="M12 4.9C15.48 4.9 17.05 6.45 17.05 9.64C17.05 12.4 15.31 13.93 12.92 15.04Q12 15.52 11.08 15.04C8.69 13.93 6.95 12.4 6.95 9.64C6.95 6.45 8.52 4.9 12 4.9Z"
        />
        <path
          data-fill="hole"
          fill="currentColor"
          stroke="none"
          d="M12 8.16c1.069 0 1.71 0.641 1.71 1.71s-0.641 1.71 -1.71 1.71 -1.71 -0.641 -1.71 -1.71 0.641 -1.71 1.71 -1.71Z"
        />
      </g>
    </AnimatedIcon>
  );
}
