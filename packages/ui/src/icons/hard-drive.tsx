import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Hard drive. */
export function HardDriveIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="hard-drive">
      <g data-part="case">
        <path
          data-fill="solid"
          d="M4 16.68V12.2C4 10.64 4.26 10.02 4.92 8.37L5.46 7.02C6.29 4.95 7.2 4.44 9.73 4.44H14.27C16.8 4.44 17.71 4.95 18.54 7.02L19.08 8.37C19.74 10.02 20 10.64 20 12.2V16.68"
        />
        <path
          data-fill="hole"
          fill="currentColor"
          stroke="none"
          d="M8 11.35c.79 0 1.04 .31 1.04 1.15S8.79 13.65 8 13.65s-1.04-.31-1.04-1.15 .25-1.15 1.04-1.15ZM12 11.35c.79 0 1.04 .31 1.04 1.15S12.79 13.65 12 13.65s-1.04-.31-1.04-1.15 .25-1.15 1.04-1.15ZM16 11.35c.79 0 1.04 .31 1.04 1.15S16.79 13.65 16 13.65s-1.04-.31-1.04-1.15 .25-1.15 1.04-1.15Z"
        />
      </g>
      <g data-part="bay">
        <path
          data-fill="surface"
          d="M6.33 11.55H17.67C20.65 11.55 21.58 12.48 21.58 15.5S20.65 19.45 17.67 19.45H6.33C3.35 19.45 2.42 18.52 2.42 15.5S3.35 11.55 6.33 11.55Z"
        />
        <circle data-fill="hole" fill="currentColor" stroke="none" cx="6.25" cy="15.5" r="1.14" />
      </g>
      <path data-part="read" data-fill="cutout" d="M13.04 15.5H17.83" />
    </AnimatedIcon>
  );
}
