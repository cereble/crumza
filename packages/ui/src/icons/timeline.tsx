import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Timeline. */
export function TimelineIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="timeline">
      <path data-fill="ink" d="M2.75 12H21.25" />
      <g data-part="start">
        <path data-fill="ink" d="M5.5 11.4V7.62" />
        <path
          data-fill="solid"
          d="M5.5 2.6c1.74 0 2.4 .66 2.4 2.4s-.66 2.4 -2.4 2.4 -2.4 -.66 -2.4 -2.4 .66 -2.4 2.4 -2.4Z"
        />
      </g>
      <g data-part="middle">
        <path data-fill="ink" d="M12 12.6V16.38" />
        <path
          data-fill="solid"
          d="M12 16.6c1.74 0 2.4 .66 2.4 2.4s-.66 2.4 -2.4 2.4 -2.4 -.66 -2.4 -2.4 .66 -2.4 2.4 -2.4Z"
        />
      </g>
      <g data-part="end">
        <path data-fill="ink" d="M18.5 11.4V7.62" />
        <path
          data-fill="solid"
          d="M18.5 2.6c1.74 0 2.4 .66 2.4 2.4s-.66 2.4 -2.4 2.4 -2.4 -.66 -2.4 -2.4 .66 -2.4 2.4 -2.4Z"
        />
      </g>
    </AnimatedIcon>
  );
}
