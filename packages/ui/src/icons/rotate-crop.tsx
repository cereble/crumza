import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Rotate crop. */
export function RotateCropIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="rotate-crop">
      <path data-part="lower" data-fill="ink" d="M5.2 7.84V14.52C5.2 17.17 6.11 18.04 8.89 18.04H17.37" />
      <path data-part="upper" data-fill="ink" d="M2.39 11.13H10.34C13.09 11.13 14.28 12.23 14.28 14.95V21.14" />
      <g data-part="arrow">
        <path data-fill="ink" d="M10.46 2.81C16.19 2.81 18.5 5.41 19.6 10.32" />
        <path data-fill="ink" d="M16.9 8.72L18.87 10.11Q19.75 10.73 20.22 9.84L21.47 7.66" />
      </g>
    </AnimatedIcon>
  );
}
