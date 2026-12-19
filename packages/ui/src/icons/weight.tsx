import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Weight. */
export function WeightIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="weight">
      <g data-part="hoist">
        <g data-part="eye">
          <path
            data-fill="ink"
            d="M9.23 6.40C9.23 4.85 10.44 3.63 12 3.63S14.77 4.85 14.77 6.40S13.56 9.17 12 9.17S9.23 7.95 9.23 6.40Z"
          />
        </g>
        <g data-part="mass">
          <path
            data-fill="surface"
            d="M10.44 8.85H13.56C15.94 8.85 16.98 9.56 17.73 11.84L19.47 17.11C20.34 19.75 19.36 20.91 16.35 20.91H7.65C4.64 20.91 3.66 19.75 4.53 17.11L6.27 11.84C7.02 9.56 8.06 8.85 10.44 8.85Z"
          />
          <path data-fill="cutout" d="M9.76 12.61L8.41 16.71" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
