import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Arrows up down. */
export function ArrowsUpDownIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="arrows-up-down">
      <g data-part="rise-rail">
        <path data-fill="ink" d="M7 5.32L7 18.74" />
      </g>
      <g data-part="rise-inner">
        <path data-fill="ink" d="M7 5.08C7.69 5.29 8.12 5.72 8.64 6.23Q10.02 7.58 11.17 8.9" />
      </g>
      <g data-part="rise-outer">
        <path data-fill="ink" d="M7 5.08C6.31 5.29 5.88 5.72 5.36 6.23Q3.98 7.58 2.83 8.9" />
      </g>
      <g data-part="fall-rail">
        <path data-fill="ink" d="M17 18.68L17 5.26" />
      </g>
      <g data-part="fall-inner">
        <path data-fill="ink" d="M17 18.92C16.31 18.71 15.88 18.28 15.36 17.77Q13.98 16.42 12.83 15.1" />
      </g>
      <g data-part="fall-outer">
        <path data-fill="ink" d="M17 18.92C17.69 18.71 18.12 18.28 18.64 17.77Q20.02 16.42 21.17 15.1" />
      </g>
    </AnimatedIcon>
  );
}
