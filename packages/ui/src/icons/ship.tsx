import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Ship. */
export function ShipIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="ship">
      <g data-part="hull">
        <path
          data-fill="solid"
          d="M9.75 6.64V4.88C9.75 3.63 10.19 3.19 11.44 3.19H12.56C13.81 3.19 14.25 3.63 14.25 4.88V6.64"
        />
        <path d="M6.16 11.46V9.71C6.16 7.42 7.04 6.64 9.35 6.64H14.65C16.96 6.64 17.84 7.42 17.84 9.71V11.46" />
        <path
          data-fill="solid"
          d="M3.74 14.12C2.98 12.83 3.37 12.32 4.89 11.85L10.27 10.19Q12 9.63 13.73 10.19L19.11 11.85C20.63 12.32 21.02 12.83 20.26 14.12L18.99 16.24C18.34 17.37 17.81 17.62 16.42 17.33Q12 16.42 7.58 17.33C6.19 17.62 5.66 17.37 5.01 16.24Z"
        />
        <path d="M12 9.91V16.88" />
        <rect data-fill="hole" stroke="none" x="11.15" y="10.98" width="1.7" height="4.98" rx=".85" />
      </g>
      <path data-part="swell" d="M3.26 21.02C6.35 22.34 8.82 20.46 12 20.46S17.65 22.34 20.74 21.02" />
    </AnimatedIcon>
  );
}
