import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Paint roller. */
export function PaintRollerIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="paint-roller">
      <path
        data-part="wash"
        fill="currentColor"
        stroke="none"
        opacity="0"
        d="M3.65 6.65V3.74C3.65 2.04 4.25 1.65 5.43 1.65H5.93C6.91 1.65 6.92 2.79 7.69 2.79C8.57 2.79 8.22 1.65 9.99 1.65H11.36C12.99 1.65 12.37 3.8 13.37 3.8C14.2 3.8 13.97 2.27 14.98 2.27C16.1 2.27 16.34 2.94 16.34 4.24V6.65Z"
      />
      <g data-part="axle">
        <path d="M17.16 5.46H18.19C20.52 5.46 21.29 6.23 21.29 8.23C21.29 10.2 20.24 10.84 18.05 11.16L13.41 11.83C12.05 12.03 11.54 12.08 11.2 12.52" />
        <path
          data-fill="solid"
          d="M6 2.8H14.02C16.41 2.8 17.16 3.51 17.16 5.46C17.16 7.41 16.41 8.12 14.02 8.12H6C3.61 8.12 2.86 7.41 2.86 5.46C2.86 3.51 3.61 2.8 6 2.8Z"
        />
      </g>
      <g data-part="handle">
        <path d="M11.2 12.52V14.87" />
        <path
          data-fill="solid"
          d="M11.2 14.87C12.9 14.87 13.37 15.43 13.32 17.04L13.27 18.65C13.22 20.18 12.76 20.7 11.2 20.7C9.64 20.7 9.18 20.18 9.13 18.65L9.08 17.04C9.03 15.43 9.5 14.87 11.2 14.87Z"
        />
      </g>
    </AnimatedIcon>
  );
}
