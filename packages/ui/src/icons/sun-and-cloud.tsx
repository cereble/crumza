import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Sun and cloud. */
export function SunAndCloudIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="sun-and-cloud">
      <g data-part="sun">
        <circle data-fill="solid" cx="15.39" cy="9.76" r="2.58" />
        <path d="M11.5 5.73L10.71 4.91M14.8 4.19L14.69 3.06M18.36 5.01L18.96 4.04M20.65 7.84L21.72 7.45M20.72 11.49L21.8 11.84" />
      </g>
      <g data-part="cloud">
        <path
          data-fill="paper"
          stroke="none"
          d="M0.72 15.8C0.89 13.66 2.11 12.29 3.85 11.41C4.94 9.34 6.84 8.54 9.2 8.54C11.36 8.54 13.17 9.31 14.32 10.81C17.07 10.82 18.7 12.95 18.7 15.8Z"
        />
        <path
          data-fill="solid"
          d="M6.18 20.48C3.77 20.48 2.52 19.18 2.52 17.12C2.52 15.29 3.45 14.06 5.45 13.7C5.87 11.87 7.23 10.82 9.2 10.82C11.04 10.82 12.32 11.61 12.98 13.21C15.64 13 17.14 14.33 17.14 16.74C17.14 19.22 15.83 20.48 13.09 20.48Z"
        />
      </g>
    </AnimatedIcon>
  );
}
