import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Bus. */
export function BusIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="bus">
      <path data-part="rise" opacity="0" d="M14.2 21.28Q17 18.68 19.8 21.28" />
      <g data-part="shuttle">
        <path
          data-fill="solid"
          d="M3.15 9.27C3.15 6.24 4.24 5.14 7.35 5.14H14.39C17.57 5.14 18.7 5.99 19.46 9.06L20.62 13.51C21.07 15.24 20.39 16.1 18.5 16.1H5.85C3.86 16.1 3.15 15.33 3.15 13.47Z"
        />
        <path d="M3.15 10.81H19.87M8.49 5.21V10.81M14.01 5.21V10.81" />
        <path
          data-fill="hole"
          stroke="none"
          d="M4.46 9.26C4.46 7.1 5.1 6.49 6.92 6.49H7.18Q7.64 6.49 7.64 6.95V9.67Q7.64 10.15 7.16 10.15H4.94Q4.46 10.15 4.46 9.67ZM9.34 7.04Q9.34 6.49 9.89 6.49H12.61Q13.16 6.49 13.16 7.04V9.6Q13.16 10.15 12.61 10.15H9.89Q9.34 10.15 9.34 9.6ZM14.86 7.01Q14.86 6.49 15.33 6.49C17.01 6.49 17.61 7.21 18.11 9.48Q18.26 10.15 17.63 10.15H15.38Q14.86 10.15 14.86 9.63Z"
        />
        <circle data-fill="surface" cx="7" cy="16.4" r="2.05" />
        <circle data-fill="surface" cx="17" cy="16.4" r="2.05" />
        <path
          data-fill="hole"
          stroke="none"
          d="M5.78 16.4a1.22 1.22 0 1 0 2.44 0a1.22 1.22 0 1 0 -2.44 0M15.78 16.4a1.22 1.22 0 1 0 2.44 0a1.22 1.22 0 1 0 -2.44 0"
        />
      </g>
    </AnimatedIcon>
  );
}
