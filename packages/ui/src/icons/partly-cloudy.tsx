import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Partly cloudy. */
export function PartlyCloudyIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="partly-cloudy">
      <g data-part="daylight">
        <circle data-fill="solid" cx="9.36" cy="9.52" r="3.42" />
        <path d="M3.586 11.912L2.597 12.321M3.586 7.128L2.597 6.719M6.968 3.746L6.559 2.757M11.752 3.746L12.161 2.757" />
      </g>
      <g data-part="bank">
        <path
          data-fill="paper"
          stroke="none"
          d="M4.01 14.08Q4.57 13.14 5.36 12.56Q6.21 11.81 7.44 11.49Q7.89 11.38 8.1 11C9.22 8.6 10.81 7.68 14.23 7.68C17.36 7.68 19.62 9.45 20.3 12.11Q20.42 12.5 20.88 12.8Q21.65 13.29 22.13 14.07L19.09 16.77H7.13Z"
        />
        <path
          data-fill="surface"
          d="M10.05 20.65C7.09 20.65 5.44 19.45 5.44 17.18C5.44 15.05 6.37 13.89 8.23 13.46C9.38 13.2 9.6 13.02 9.94 12.08C10.56 10.39 11.92 9.78 14.23 9.78C16.56 9.78 17.95 10.87 18.39 12.93C18.57 13.76 18.84 14.02 19.55 14.35C20.66 14.87 21.24 15.72 21.24 17.26C21.24 19.55 19.85 20.65 17.1 20.65Z"
        />
      </g>
    </AnimatedIcon>
  );
}
