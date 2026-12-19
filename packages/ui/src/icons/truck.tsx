import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Truck. */
export function TruckIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="truck">
      <g data-part="deck">
        <path
          data-fill="solid"
          d="M14.4 15.1V8.86Q14.4 7.72 15.54 7.72H16.36C17.97 7.72 18.44 8.06 19.29 9.55L20.49 11.65C20.93 12.4 21.08 12.89 21.08 13.78Q21.08 15.1 19.76 15.1Z"
        />
        <path d="M2.96 15.1H19.33" />
        <path d="M14.4 11.81H20.54" />
        <path
          data-fill="hole"
          stroke="none"
          d="M15.5 9.42Q15.5 8.88 16.04 8.88H16.33C17.4 8.88 17.67 9.06 18.2 10L19.05 11.48Q19.4 12.11 18.65 12.11H16.04Q15.5 12.11 15.5 11.57Z"
        />
      </g>
      <g data-part="parcel">
        <path
          data-fill="solid"
          d="M3.19 9.32C3.19 7.22 3.91 6.5 6.01 6.5H8.43C10.53 6.5 11.25 7.22 11.25 9.32V12.26C11.25 14.36 10.53 15.1 8.43 15.1H6.01C3.91 15.1 3.19 14.36 3.19 12.26Z"
        />
        <path d="M7.22 6.5V9.46" />
        <path data-fill="hole" stroke="none" d="M6.24 5.52H8.2V9.46a.98 .98 0 0 1 -1.96 0Z" />
      </g>
      <g data-part="wheels">
        <circle data-fill="surface" cx="6.42" cy="17.65" r="2.19" />
        <circle data-fill="surface" cx="17.75" cy="17.65" r="2.19" />
        <path
          data-fill="hole"
          stroke="none"
          d="M5.08 17.65a1.34 1.34 0 1 0 2.68 0a1.34 1.34 0 1 0 -2.68 0M16.41 17.65a1.34 1.34 0 1 0 2.68 0a1.34 1.34 0 1 0 -2.68 0"
        />
      </g>
    </AnimatedIcon>
  );
}
