import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Takeoff. */
export function TakeoffIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="takeoff">
      <path data-part="runway" pathLength="1" d="M3 20.65H21" />
      <path data-part="thrust" opacity="0" pathLength="1" d="M6.82 16.12Q4.64 16.94 2.32 17.02" />
      <g data-part="jet">
        <path
          data-fill="solid"
          d="M2.13 9.53C1.38 8.26 2.38 7.51 3.60 8.10L6.88 9.69C7.87 10.18 8.19 10.22 9.23 9.84L10.03 9.55C11.16 9.14 11.39 8.40 10.42 7.61L9.73 7.06C8.98 6.45 9.15 5.51 10.04 5.18C10.57 4.99 11.09 5.15 11.81 5.49L14.93 6.98C15.66 7.33 16.11 7.34 16.86 7.06L17.82 6.71C19.53 6.09 21.18 6.43 21.47 7.23C21.80 8.13 20.98 8.95 19.40 9.52L16.17 10.70C15.12 11.08 14.89 11.42 14.36 12.40L12.48 15.94C12.12 16.63 11.78 16.93 11.08 17.19C10.13 17.54 9.42 16.74 9.56 15.81L9.68 15.13C9.91 13.73 9.32 13.19 8.11 13.63L8.02 13.67C6.61 14.18 4.81 13.86 3.84 12.47L2.13 9.53Z"
        />
        <path data-fill="cutout" stroke="none" d="M16.89 8.67L18.62 8.04" />
      </g>
    </AnimatedIcon>
  );
}
