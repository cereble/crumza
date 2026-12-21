import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Eye. */
export function EyeIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="eye">
      <path
        data-part="almond"
        data-fill="solid"
        d="M2.48 12C2.48 10.1 6.28 4.7 12 4.7S21.52 10.1 21.52 12S17.72 19.3 12 19.3S2.48 13.9 2.48 12Z"
      />
      <path data-part="focus" data-fill="hole" d="M12 9.02a2.98 2.98 0 1 1 0 5.96a2.98 2.98 0 1 1 0-5.96Z" />
      <g data-part="half" opacity="0">
        <path
          data-fill="solid"
          d="M2.61 12.13C2.61 10.96 6.54 7.46 12 7.46S21.39 10.96 21.39 12.13S17.6 17.96 12 17.96S2.61 13.3 2.61 12.13Z"
        />
        <path
          data-fill="hole"
          d="M9.4 11.22Q12 10.76 14.6 11.22C14.76 13.55 13.77 14.79 12 14.79S9.24 13.55 9.4 11.22Z"
        />
      </g>
      <g data-part="narrow" opacity="0">
        <path
          data-fill="solid"
          d="M2.74 12.12C2.74 11.51 7.22 10.15 12 10.15S21.26 11.51 21.26 12.12S17.08 16.81 12 16.81S2.74 12.73 2.74 12.12Z"
        />
        <path
          data-fill="hole"
          fill="currentColor"
          stroke="none"
          d="M9.88 12.72Q12 12.27 14.12 12.72C14.12 14.93 9.88 14.93 9.88 12.72Z"
        />
      </g>
      <path
        data-part="closed"
        opacity="0"
        d="M2.8 11.56C7.65 15.81 16.35 15.81 21.2 11.56M6.4 13.69L5.01 15.61M17.6 13.69L18.99 15.61"
      />
    </AnimatedIcon>
  );
}
