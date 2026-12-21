import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Verified profile. */
export function VerifiedProfileIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="verified-profile">
      <circle data-part="head" data-fill="solid" cx="9.06" cy="7.02" r="3.93" />
      <path
        data-part="shoulders"
        data-fill="solid"
        d="M9.06 14.11C13.26 14.11 15.82 16.1 15.82 19.04C15.82 20.76 14.17 21.19 9.06 21.19C3.95 21.19 2.3 20.76 2.3 19.04C2.3 16.1 4.86 14.11 9.06 14.11Z"
      />
      <g data-part="check">
        <path data-fill="ink" d="M17.47 12.16C17.86 12.16 18.11 11.94 18.5 11.54C19.71 10.3 20.61 9.25 21.58 8.1" />
        <path
          data-part="tail"
          data-fill="ink"
          d="M17.47 12.16C17.08 12.16 16.81 11.9 16.47 11.54Q15.87 10.9 15.33 10.25"
        />
      </g>
    </AnimatedIcon>
  );
}
