import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Cloud sun. */
export function CloudSunIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cloud-sun">
      <g data-part="rise">
        <circle data-fill="solid" cx="9.41" cy="9.15" r="3.27" />
        <g data-part="beams">
          <path d="M3.44 9.15H2.19M5.18 4.92L4.3 4.04M9.41 3.18V1.93M13.64 4.92L14.52 4.04" />
        </g>
      </g>
      <g data-part="bank">
        <path
          stroke="none"
          data-fill="paper"
          d="M9.45 20.74C6.08 20.74 4.37 19.37 4.37 16.78C4.37 14.42 5.81 12.81 8.61 12.96C9.34 10.45 11.04 9.08 13.39 9.08C16.06 9.08 17.92 10.71 18.24 13.65C20.23 13.86 21.23 15.09 21.23 17.11C21.23 19.61 19.25 20.74 16.18 20.74Z"
        />
        <path
          data-fill="knockout"
          d="M9.45 20.74C6.08 20.74 4.37 19.37 4.37 16.78C4.37 14.42 5.81 12.81 8.61 12.96C9.34 10.45 11.04 9.08 13.39 9.08C16.06 9.08 17.92 10.71 18.24 13.65C20.23 13.86 21.23 15.09 21.23 17.11C21.23 19.61 19.25 20.74 16.18 20.74Z"
        />
      </g>
    </AnimatedIcon>
  );
}
