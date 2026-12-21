import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Compact menu. */
export function CompactMenuIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="compact-menu">
      <g data-part="bar">
        <path data-fill="ink" d="M4.4 8.19Q12 7.74 19.6 8.19" />
      </g>
      <g data-part="heel">
        <path data-fill="ink" d="M4.4 15.965Q7.45 15.82 10.5 15.82" />
      </g>
      <g data-part="point">
        <path data-fill="ink" d="M10.5 15.82Q13.55 15.82 16.6 15.965" />
      </g>
    </AnimatedIcon>
  );
}
