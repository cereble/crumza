import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Mobile. */
export function MobileIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="mobile">
      <g data-part="device">
        <path
          data-fill="solid"
          d="M10.86 2.85H13.14C16.66 2.85 17.52 3.8 17.52 7.23V16.77C17.52 20.2 16.66 21.15 13.14 21.15H10.86C7.34 21.15 6.48 20.2 6.48 16.77V7.23C6.48 3.8 7.34 2.85 10.86 2.85Z"
        />
        <path data-fill="hole" fill="currentColor" d="M10.9 6.31h2.2a.22 .22 0 1 1 0 .44h-2.2a.22 .22 0 1 1 0 -.44Z" />
        <path data-fill="hole" fill="currentColor" d="M11.4 17.2a.6 .6 0 1 0 1.2 0 .6 .6 0 1 0 -1.2 0Z" />
      </g>
      <path data-part="left" opacity="0" d="M2.88 9.3Q2.17 12 2.88 14.7" />
      <path data-part="right" opacity="0" d="M21.12 9.3Q21.83 12 21.12 14.7" />
    </AnimatedIcon>
  );
}
