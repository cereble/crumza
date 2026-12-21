import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Forest. */
export function ForestIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="forest">
      <path
        data-part="long-shadow"
        pathLength="1"
        strokeDasharray=".78 1"
        strokeDashoffset="-.1"
        d="M2.14 20.84H13.38"
      />
      <path
        data-part="short-shadow"
        pathLength="1"
        strokeDasharray=".71 1"
        strokeDashoffset="-.23"
        d="M13.93 20.84H21.92"
      />
      <g data-part="tall">
        <path d="M7.59 17.17V20.5" />
        <path
          data-fill="solid"
          d="M7.59 3.16C8.18 3.16 8.52 3.51 9.17 4.78L11.17 8.69C11.82 9.96 11.44 10.5 10.13 10.5H9.8L11.89 14.4C12.86 16.21 12.43 16.93 10.61 16.93H4.57C2.75 16.93 2.32 16.21 3.29 14.4L5.38 10.5H5.05C3.74 10.5 3.36 9.96 4.01 8.69L6.01 4.78C6.66 3.51 7 3.16 7.59 3.16Z"
        />
      </g>
      <g data-part="small">
        <path d="M18.43 17.17V20.5" />
        <path
          data-fill="solid"
          d="M18.43 9.63C18.87 9.63 19.18 9.84 19.67 10.55L20.76 12.14C21.28 12.9 21.06 13.26 20.2 13.26H19.97L21.12 15.12C21.82 16.25 21.49 16.93 20.29 16.93H16.57C15.37 16.93 15.04 16.25 15.74 15.12L16.89 13.26H16.66C15.8 13.26 15.58 12.9 16.1 12.14L17.19 10.55C17.68 9.84 17.99 9.63 18.43 9.63Z"
        />
      </g>
      <circle data-part="sun" data-fill="solid" pathLength="1" opacity="0" cx="18.14" cy="4.71" r="2.08" />
    </AnimatedIcon>
  );
}
