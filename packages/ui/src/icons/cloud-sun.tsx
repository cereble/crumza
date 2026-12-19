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

/** Sun behind clouds. */
export function CloudSunIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cloud-sun-2">
      <g data-part="dawn">
        <circle data-fill="solid" cx="12" cy="12" r="4.52" />
        <path d="M12 4.36V3.01" />
        <g data-part="west">
          <path d="M5.25 8.41L4.06 7.78" />
        </g>
        <g data-part="left">
          <path d="M8.07 5.45L7.37 4.29" />
        </g>
        <g data-part="right">
          <path d="M15.93 5.45L16.63 4.29" />
        </g>
        <g data-part="east">
          <path d="M18.75 8.41L19.94 7.78" />
        </g>
      </g>
      <g data-part="horizon">
        <path
          stroke="none"
          data-fill="paper"
          d="M7.14 20.98C4.21 20.98 2.67 19.91 2.67 17.77C2.67 15.93 3.73 14.79 5.66 14.77C6.42 13.33 7.79 12.57 9.68 12.57C11.21 12.57 12.38 13.14 13.03 14.17C14.89 12.73 17.04 13.17 18.2 15.03C20.21 14.92 21.33 16.14 21.33 17.99C21.33 20.05 19.82 20.98 17.12 20.98Z"
        />
        <path
          data-fill="knockout"
          d="M7.14 20.98C4.21 20.98 2.67 19.91 2.67 17.77C2.67 15.93 3.73 14.79 5.66 14.77C6.42 13.33 7.79 12.57 9.68 12.57C11.21 12.57 12.38 13.14 13.03 14.17C14.89 12.73 17.04 13.17 18.2 15.03C20.21 14.92 21.33 16.14 21.33 17.99C21.33 20.05 19.82 20.98 17.12 20.98Z"
        />
      </g>
    </AnimatedIcon>
  );
}
