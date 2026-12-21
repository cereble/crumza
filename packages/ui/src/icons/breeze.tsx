import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Breeze. */
export function BreezeIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="breeze">
      <path
        data-part="current"
        data-fill="ink"
        d="M4.35 10.36H11.26C14.31 10.36 15.64 9.17 15.64 6.58C15.64 4.06 14.42 2.99 11.95 2.99C10.12 2.99 8.95 3.83 8.95 5.47C8.95 5.99 9.11 6.41 9.43 6.77"
      />
      <path data-part="wake" data-fill="ink" d="M3.87 15.41C5.66 15.41 7.54 14.91 9.13 14.91" />
      <g data-part="blade">
        <path d="M15.94 17.59Q14.54 19.1 12.92 20.54" />
        <path
          data-fill="solid"
          d="M13.71 18.86C13.71 14.79 15.89 12.79 20.35 12.79Q21.33 12.79 21.33 13.81C21.33 17.65 19.28 19.81 14.75 19.81Q13.71 19.81 13.71 18.86Z"
        />
        <path data-fill="cutout" d="M15.71 17.84Q16.96 16.53 18.17 15.97" />
      </g>
    </AnimatedIcon>
  );
}
