import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Rolling decline. */
export function RollingDeclineIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="rolling-decline">
      <g data-part="slope">
        <path data-fill="ink" d="M5.15 5.96C13.94 5.96 11.96 11.11 19.6 17.54" />
        <path data-fill="ink" d="M14.25 18.23C20.37 18.63 20.71 18.21 20.29 12.14" />
      </g>
      <g data-part="point">
        <circle data-fill="surface" cx="5.15" cy="5.96" r="2.36" />
      </g>
    </AnimatedIcon>
  );
}
