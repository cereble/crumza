import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** User plus. */
export function UserPlusIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="user-plus">
      <g data-part="head">
        <path
          data-fill="solid"
          d="M8.95 3.37C11.15 3.37 12.51 4.81 12.51 6.95S11.13 10.71 8.95 10.71S5.39 9.09 5.39 6.95S6.75 3.37 8.95 3.37Z"
        />
      </g>
      <g data-part="shoulders">
        <path
          data-fill="solid"
          d="M8.95 14.18C13.07 14.18 15.47 16.17 15.47 18.81C15.47 20.41 14.65 20.94 12.57 20.94H5.33C3.25 20.94 2.43 20.41 2.43 18.81C2.43 16.17 4.83 14.18 8.95 14.18Z"
        />
      </g>
      <g data-part="invite">
        <g data-part="bar">
          <path data-fill="ink" d="M16.24 10H21.26" />
        </g>
        <g data-part="stem">
          <path data-fill="ink" d="M18.75 7.23V12.77" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
