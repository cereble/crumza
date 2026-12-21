import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Signal. */
export function SignalIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="signal">
      <g data-part="beacon">
        <path data-fill="bead" d="M11.36 12c0-.46.18-.64.64-.64s.64.18.64.64-.18.64-.64.64-.64-.18-.64-.64Z" />
      </g>
      <g data-part="left">
        <path data-fill="ink" d="M9 8.55C7.8 9.69 7.4 10.49 7.4 12s.4 2.31 1.6 3.45" />
      </g>
      <g data-part="right">
        <path data-fill="ink" d="M15 8.55c1.2 1.14 1.6 1.94 1.6 3.45s-.4 2.31-1.6 3.45" />
      </g>
      <g data-part="left-edge">
        <path data-fill="ink" d="M6.12 5.15C4.02 7.29 3.25 8.96 3.25 12s.77 4.71 2.87 6.85" />
      </g>
      <g data-part="right-edge">
        <path data-fill="ink" d="M17.88 5.15c2.1 2.14 2.87 3.81 2.87 6.85s-.77 4.71-2.87 6.85" />
      </g>
    </AnimatedIcon>
  );
}
