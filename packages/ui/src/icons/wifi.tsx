import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Wi-Fi. */
export function WifiIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="wifi">
      <g data-part="point">
        <path data-fill="bead" d="M11.19 19.25c0-.58.23-.81.81-.81s.81.23.81.81-.23.81-.81.81-.81-.23-.81-.81Z" />
      </g>
      <g data-part="far">
        <path data-fill="ink" d="M2.55 8.57C5.63 5.53 7.96 4.66 12 4.66s6.37.87 9.45 3.91" />
      </g>
      <g data-part="middle">
        <path data-fill="ink" d="M5.66 12.02C7.75 9.97 9.2 9.33 12 9.33s4.25.64 6.34 2.69" />
      </g>
      <g data-part="near">
        <path data-fill="ink" d="M8.75 15.45c1.03-1.03 1.89-1.5 3.25-1.5s2.22.47 3.25 1.5" />
      </g>
    </AnimatedIcon>
  );
}
