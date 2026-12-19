import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Cast. */
export function CastIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cast">
      <g data-part="screen">
        <path
          data-fill="solid"
          stroke="none"
          d="M2.89 7.28C3 4.62 4.53 3.58 7.96 3.58H15.65C19.84 3.58 21.19 4.93 21.19 9.12V14.6C21.19 18.79 19.84 20.14 15.65 20.14H14.6C14.6 13.2 9.43 8.13 2.89 8.13Z"
        />
        <path d="M2.89 7.28C3 4.62 4.53 3.58 7.96 3.58H15.65C19.84 3.58 21.19 4.93 21.19 9.12V14.6C21.19 18.79 19.84 20.14 15.65 20.14H15.45" />
      </g>
      <circle data-part="sender" data-fill="always" cx="3.35" cy="19.88" r=".65" />
      <path data-part="near" d="M3 15.29C5.96 15.37 7.78 17.19 7.86 20.15" />
      <path data-part="far" d="M2.98 11.5C8.18 11.62 11.53 14.97 11.65 20.17" />
      <path
        data-part="play"
        opacity="0"
        data-fill="hole"
        stroke="none"
        fill="currentColor"
        d="M13.76 7.78Q13.76 6.5 14.85 7.16L18.33 9.28Q19.25 9.87 18.33 10.46L14.85 12.58Q13.76 13.24 13.76 11.96Z"
      />
    </AnimatedIcon>
  );
}
