import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Zoom outwards. */
export function ZoomOutwardsIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="zoom-outwards">
      <g data-part="upper">
        <path d="M14.09 3.36H17.07C19.74 3.36 20.64 4.26 20.64 6.93V9.91" />
        <path
          data-fill="solid"
          stroke="none"
          d="M13.49 3.96L20.04 10.51L20.64 9.91V6.93C20.64 4.26 19.74 3.36 17.07 3.36H14.09Z"
        />
        <g data-part="reach">
          <path data-fill="ink" pathLength="1" d="M19.51 4.49l-5.86 5.86" />
        </g>
      </g>
      <g data-part="lower">
        <path d="M9.91 20.64H6.93C4.26 20.64 3.36 19.74 3.36 17.07V14.09" />
        <path
          data-fill="solid"
          stroke="none"
          d="M10.51 20.04L3.96 13.49L3.36 14.09V17.07C3.36 19.74 4.26 20.64 6.93 20.64H9.91Z"
        />
        <g data-part="pull">
          <path data-fill="ink" pathLength="1" d="M4.49 19.51l5.86-5.86" />
        </g>
      </g>
      <g data-part="tile" opacity="0">
        <path
          data-fill="solid"
          d="M10.71 7.26H13.29C15.93 7.26 16.74 8.07 16.74 10.71V13.29C16.74 15.93 15.93 16.74 13.29 16.74H10.71C8.07 16.74 7.26 15.93 7.26 13.29V10.71C7.26 8.07 8.07 7.26 10.71 7.26Z"
        />
      </g>
    </AnimatedIcon>
  );
}
