import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Route. */
export function RouteIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="route">
      <g data-part="start">
        <path data-part="bend" d="M4.65 16.71C4.65 12.92 5.25 11.44 7.17 11.25" />
        <circle data-fill="solid" cx="4.65" cy="19.07" r="2.37" />
      </g>
      <path data-part="trail" d="M10.16 11.42Q11.25 11.49 12.15 11.09" />
      <path
        data-part="pointer"
        data-fill="solid"
        d="M19.85 2.76A1.11 1.11 0 0 1 21.29 4.2L18.13 12.13A1.11 1.11 0 0 1 16.07 12.15L15.26 10.18Q14.85 9.2 13.87 8.79L11.9 7.98A1.11 1.11 0 0 1 11.92 5.92Z"
      />
    </AnimatedIcon>
  );
}
