import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Users. */
export function UsersIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="users">
      <path
        data-part="follower"
        data-fill="solid"
        d="M17.95 4.02C19.81 4.02 20.85 5.14 20.85 6.92C20.85 8.76 19.8 9.95 17.95 9.95C16.1 9.95 15.05 8.76 15.05 6.92C15.05 5.14 16.09 4.02 17.95 4.02Z"
      />
      <path
        data-part="shoulder"
        data-fill="solid"
        d="M16.45 13.54C19.73 13.54 21.53 15.16 21.53 17.72C21.53 19.16 20.75 19.62 18.65 19.62H14.25C12.15 19.62 11.37 19.16 11.37 17.72C11.37 15.16 13.17 13.54 16.45 13.54Z"
      />
      <path
        data-part="lead"
        data-fill="solid"
        d="M8.14 3.18C10.34 3.18 11.58 4.51 11.58 6.62C11.58 8.81 10.32 10.22 8.14 10.22C5.96 10.22 4.7 8.81 4.7 6.62C4.7 4.51 5.94 3.18 8.14 3.18Z"
      />
      <g data-part="bust">
        <path
          data-fill="paper"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          stroke="none"
          d="M9.89 11.56C14.42 11.77 17.32 14.35 17.32 18.66C17.32 20.22 17.08 21.46 16.38 22.56H9.89Z"
        />
        <path
          data-fill="solid"
          d="M8.55 13.95C12.48 13.95 14.67 15.79 14.67 18.66C14.67 20.24 13.97 20.73 11.83 20.73H5.27C3.13 20.73 2.43 20.24 2.43 18.66C2.43 15.79 4.62 13.95 8.55 13.95Z"
        />
      </g>
    </AnimatedIcon>
  );
}
