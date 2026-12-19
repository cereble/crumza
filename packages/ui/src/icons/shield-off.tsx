import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Shield off. */
export function ShieldOffIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="shield-off">
      <g data-part="upper">
        <path
          data-fill="solid"
          d="M9.513 4.043C10.489 3.507 11.021 2.94 12 2.94C13.67 2.94 14.04 4.59 17.53 4.92C20.07 5.16 20.27 6.35 20.27 9.04C20.27 10.989 20.085 12.625 19.559 14.089"
        />
        <path data-fill="solid" stroke="none" d="M9.893 3.663 19.939 13.709 18.958 14.69 8.912 4.644Z" />
      </g>
      <g data-part="lower">
        <path
          data-fill="solid"
          d="M14.46 19.93C14.307 20.033 14.151 20.137 13.99 20.24Q12 21.56 10.01 20.24C5.004 17.015 3.757 14.103 3.73 9.2"
        />
        <path data-fill="solid" stroke="none" d="M14.08 20.31 3.35 9.58 4.331 8.599 15.061 19.329Z" />
      </g>
      <path data-part="heel" data-fill="ink" d="M3.45 3.45 12 12" />
      <path data-part="point" data-fill="ink" d="M12 12 20.55 20.55" />
    </AnimatedIcon>
  );
}
