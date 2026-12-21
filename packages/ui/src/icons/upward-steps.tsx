import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Upward steps. */
export function UpwardStepsIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="upward-steps">
      <g data-part="arrow">
        <path data-fill="ink" d="M3.45 10.94C8.56 10.46 15.04 8.01 19.78 4.19" />
        <path data-fill="ink" d="M15.94 3.55C20.81 3.22 20.9 3.38 20.2 7.79" />
      </g>
      <g data-part="first">
        <path
          data-fill="solid"
          d="M4.13 15.65H4.87C6.18 15.65 6.63 16.1 6.63 17.41V19.13C6.63 20.44 6.18 20.89 4.87 20.89H4.13C2.82 20.89 2.37 20.44 2.37 19.13V17.41C2.37 16.1 2.82 15.65 4.13 15.65Z"
        />
      </g>
      <g data-part="second">
        <path
          data-fill="solid"
          d="M11.63 13.85H12.37C13.68 13.85 14.13 14.3 14.13 15.61V19.13C14.13 20.44 13.68 20.89 12.37 20.89H11.63C10.32 20.89 9.87 20.44 9.87 19.13V15.61C9.87 14.3 10.32 13.85 11.63 13.85Z"
        />
      </g>
      <g data-part="third">
        <path
          data-fill="solid"
          d="M19.13 12.05H19.87C21.18 12.05 21.63 12.5 21.63 13.81V19.13C21.63 20.44 21.18 20.89 19.87 20.89H19.13C17.82 20.89 17.37 20.44 17.37 19.13V13.81C17.37 12.5 17.82 12.05 19.13 12.05Z"
        />
      </g>
    </AnimatedIcon>
  );
}
