import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Cyclist. */
export function CyclistIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cyclist">
      <g data-part="ride">
        <g data-part="rear">
          <path data-fill="ink" d="M2.648 17.249A2.88 2.88 0 1 0 5.099 14.798" />
          <path data-fill="ink" opacity="0.42" d="M2.648 17.249A2.88 2.88 0 0 1 5.099 14.798" />
        </g>
        <g data-part="front">
          <path data-fill="ink" d="M15.934 16.343A2.88 2.88 0 1 0 19.05 14.823" />
          <path data-fill="ink" opacity="0.42" d="M15.934 16.343A2.88 2.88 0 0 1 19.05 14.823" />
        </g>
        <g data-part="rider">
          <path
            data-fill="ink"
            d="M9.08 10.33L11.62 7.86Q12.42 7.07 13.18 7.79L15.21 9.64C16.12 10.47 16.91 10.4 18.46 10.4"
          />
          <circle data-part="head" cx="15.69" cy="4.51" r="2.02" fill="currentColor" stroke="none" />
          <g data-part="thigh">
            <path data-fill="ink" d="M9.08 10.33C9.92 11.19 11.27 12.35 11.77 13.44" />
            <path data-part="shin" data-fill="ink" d="M11.77 13.44Q11.98 14.91 12 16.77" />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}
