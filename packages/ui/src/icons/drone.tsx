import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Drone. */
export function DroneIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="drone">
      <g data-part="frame">
        <path d="M6 6 9.6 9.6M18 6 14.4 9.6M6 18 9.6 14.4M18 18 14.4 14.4" />
        <path
          data-fill="solid"
          d="M9.62 11.17C9.62 9.13 10.18 8.64 12 8.64S14.38 9.13 14.38 11.17V12.83C14.38 14.87 13.82 15.36 12 15.36S9.62 14.87 9.62 12.83Z"
        />
        <circle data-fill="hole" stroke="none" cx="12" cy="10.98" r="1.26" />
      </g>
      <path data-fill="ink" data-part="nw" d="M6 6Q5.15 5.21 3.9 5.02M6 6Q7.11 5.66 7.9 4.67M6 6Q5.74 7.13 6.2 8.31" />
      <path
        data-fill="ink"
        data-part="ne"
        d="M18 6Q18.85 5.21 20.1 5.02M18 6Q18.26 7.13 17.8 8.31M18 6Q16.89 5.66 16.1 4.67"
      />
      <path
        data-fill="ink"
        data-part="sw"
        d="M6 18Q6.06 19.16 5.4 20.24M6 18Q4.97 17.47 4.36 16.36M6 18Q6.97 17.37 8.24 17.4"
      />
      <path
        data-fill="ink"
        data-part="se"
        d="M18 18Q17.94 19.16 18.6 20.24M18 18Q17.03 17.37 15.76 17.4M18 18Q19.03 17.47 19.64 16.36"
      />
    </AnimatedIcon>
  );
}
