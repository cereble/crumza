import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Activity. */
export function ActivityIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="activity">
      <g data-part="pulse">
        <path data-fill="ink" d="M9.49 4.71C11.62 4.71 12.38 19.29 14.51 19.29" />
        <g data-part="lead">
          <path data-fill="ink" d="M2.96 12h2.09C7.23 12 7.36 4.71 9.49 4.71" />
        </g>
        <g data-part="echo">
          <path data-fill="ink" d="M14.51 19.29C16.64 19.29 16.77 12 18.95 12h2.09" />
        </g>
        <g data-part="sensor" opacity="0">
          <circle data-fill="bead" cx="12" cy="12" r=".71" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
