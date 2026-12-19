import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Stethoscope. */
export function StethoscopeIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="stethoscope">
      <path data-fill="ink" d="M8.04 13.02V15.25" />
      <g data-part="tube">
        <path
          data-fill="ink"
          d="M8.04 14.44V16.65C8.04 19.61 10.23 21.32 13.68 21.32C17.13 21.32 19.21 19.61 19.21 16.65V13.15"
        />
      </g>
      <g data-part="left">
        <path
          data-fill="ink"
          d="M8.04 13.02C4.92 13.02 3.04 11.01 3.04 7.81V6.19C3.04 4.61 3.58 4.05 5.02 4.05M5.02 3.16V4.94"
        />
      </g>
      <g data-part="right">
        <path
          data-fill="ink"
          d="M8.04 13.02C11.16 13.02 13.03 11.01 13.03 7.81V6.19C13.03 4.61 12.49 4.05 11.06 4.05M11.06 3.16V4.94"
        />
      </g>
      <g data-part="head">
        <path data-fill="ink" d="M19.21 15.42V11.97" />
        <path data-fill="solid" d="M16.57 9.33a2.64 2.64 0 1 1 5.28 0a2.64 2.64 0 1 1-5.28 0Z" />
      </g>
    </AnimatedIcon>
  );
}
