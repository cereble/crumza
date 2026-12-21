import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Sun behind clouds. */
export function SunBehindCloudsIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="sun-behind-clouds">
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
