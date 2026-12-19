import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** At. */
export function AtIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="at">
      <path
        data-part="loop"
        data-fill="ink"
        pathLength="1"
        strokeDasharray=".856 1"
        d="M15.17 8.63V13.36C15.17 17.72 21.1 17.47 21.1 12C21.1 6.56 17.44 2.9 12 2.9S2.9 6.56 2.9 12S6.56 21.1 12 21.1S21.1 17.44 21.1 12"
      />
      <path
        data-part="letter"
        data-fill="ink"
        d="M15.17 11.98C15.17 10.21 13.84 8.94 12.06 8.94S8.95 10.21 8.95 11.98S10.28 15.02 12.06 15.02S15.17 13.75 15.17 11.98Z"
      />
      <path
        data-part="shoulders"
        opacity="0"
        data-fill="ink"
        pathLength="1"
        strokeDasharray="1 2"
        d="M6.26 19.15C6.42 17.17 8.75 16.12 12 16.12S17.58 17.17 17.74 19.15"
      />
    </AnimatedIcon>
  );
}
