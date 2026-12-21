import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Home. */
export function HomeIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="home">
      <g data-part="house">
        <g data-part="chimney">
          <path data-fill="solid" d="M16.1 7.6V4.64C16.1 3.25 16.5 2.85 17.89 2.85S19.68 3.25 19.68 4.64V11" />
        </g>
        <path
          data-fill="surface"
          d="M2.79 12.16C2.79 9.49 3.14 8.76 5.15 7.1L8.18 4.59C9.63 3.39 10.49 3.01 11.62 3.01C12.75 3.01 13.58 3.41 15.15 4.59L18.73 7.28C20.83 8.86 21.21 9.6 21.21 12.22V15.88C21.21 19.72 20.02 20.96 16.21 20.96C15.23 20.96 14.86 20.59 14.86 19.61V17.04C14.86 14.92 14.12 14.18 12 14.18S9.14 14.92 9.14 17.04V19.61C9.14 20.59 8.77 20.96 7.79 20.96C3.98 20.96 2.79 19.72 2.79 15.88Z"
        />
      </g>
      <g data-part="welcome" opacity="0">
        <path
          data-fill="always"
          stroke="none"
          d="M18.4 5.93C18.08 5.93 15.03 3.95 15.03 1.96C15.03 .15 17.32-.54 18.4 1.27C19.48-.54 21.77 .15 21.77 1.96C21.77 3.95 18.72 5.93 18.4 5.93Z"
        />
      </g>
    </AnimatedIcon>
  );
}
