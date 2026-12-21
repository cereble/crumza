import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Circuit traces. */
export function CircuitTracesIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="circuit-traces">
      <g data-part="left-wire">
        <path data-fill="ink" d="M3.35 20.8V16.85q0-1 .7-1.7l1.2-1.2q.7-.7 .7-1.7V9.74" />
        <circle data-fill="solid" cx="5.95" cy="8" r="1.74" />
      </g>
      <g data-part="left-signal" opacity="0" fill="currentColor" stroke="none">
        <circle cx="5.95" cy="8" r="1.93" />
        <circle data-fill="hole" stroke="none" cx="5.95" cy="8" r="0.96" />
      </g>
      <g data-part="middle-wire">
        <path data-fill="ink" d="M10.25 20.8V14.5q0-1 .7-1.7l1.2-1.2q.7-.7 .7-1.7V7.39" />
        <circle data-fill="solid" cx="12.85" cy="5.65" r="1.74" />
      </g>
      <g data-part="middle-signal" opacity="0" fill="currentColor" stroke="none">
        <circle cx="12.85" cy="5.65" r="1.93" />
        <circle data-fill="hole" stroke="none" cx="12.85" cy="5.65" r="0.96" />
      </g>
      <g data-part="right-wire">
        <path data-fill="ink" d="M17.1 20.8V18.45q0-1 .7-1.7l1.2-1.2q.7-.7 .7-1.7V11.94" />
        <circle data-fill="solid" cx="19.7" cy="10.2" r="1.74" />
      </g>
      <g data-part="right-signal" opacity="0" fill="currentColor" stroke="none">
        <circle cx="19.7" cy="10.2" r="1.93" />
        <circle data-fill="hole" stroke="none" cx="19.7" cy="10.2" r="0.96" />
      </g>
    </AnimatedIcon>
  );
}
