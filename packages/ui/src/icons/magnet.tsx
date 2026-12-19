import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Magnet. */
export function MagnetIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="magnet">
      <g data-part="core">
        <path
          data-fill="solid"
          d="M3.47 8.44C3.47 6.94 3.96 6.45 5.46 6.45H6.98C8.48 6.45 8.97 6.94 8.97 8.44V12.48C8.97 14.76 9.91 15.72 12 15.72C14.09 15.72 15.03 14.76 15.03 12.48V8.44C15.03 6.94 15.52 6.45 17.02 6.45H18.54C20.04 6.45 20.53 6.94 20.53 8.44V12.48C20.53 17.77 17.19 21.23 12 21.23C6.81 21.23 3.47 17.77 3.47 12.48Z"
        />
        <path data-fill="cutout" d="M4.58 10.57H7.86M16.14 10.57H19.42" />
      </g>
      <path data-part="left" d="M7.24 2.59L10.34 2.59" />
      <path data-part="right" d="M13.66 2.59L16.76 2.59" />
    </AnimatedIcon>
  );
}
