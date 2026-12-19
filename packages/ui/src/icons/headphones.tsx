import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Headphones. */
export function HeadphonesIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="headphones">
      <g data-part="arch">
        <path data-fill="ink" d="M4.25 12v-.7C4.25 6.08 6.78 3.5 12 3.5s7.75 2.58 7.75 7.8v.7" />
      </g>
      <g data-part="left-cup">
        <path
          data-fill="solid"
          d="M5.77 12c1.96 0 2.67.77 2.67 2.85v3.05c0 2.08-.71 2.85-2.67 2.85S3.1 19.98 3.1 17.9v-3.05C3.1 12.77 3.81 12 5.77 12Z"
        />
      </g>
      <g data-part="right-cup">
        <path
          data-fill="solid"
          d="M18.23 12c1.96 0 2.67.77 2.67 2.85v3.05c0 2.08-.71 2.85-2.67 2.85s-2.67-.77-2.67-2.85v-3.05c0-2.08.71-2.85 2.67-2.85Z"
        />
      </g>
    </AnimatedIcon>
  );
}
