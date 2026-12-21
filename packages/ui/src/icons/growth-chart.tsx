import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Growth chart. */
export function GrowthChartIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="growth-chart">
      <path data-fill="ink" d="M2.55 3.05V15.87C2.55 19.71 4.23 21.13 8.13 21.13H21.1" />
      <g data-part="base">
        <path data-fill="ink" d="M7.42 15.77C8.86 13.8 9.61 11.71 10.89 11.71C12.03 11.71 12.64 13.8 13.91 13.8" />
      </g>
      <g data-part="shoot">
        <path data-fill="ink" d="M13.91 13.8C15.48 13.8 17.33 9.11 19.36 7.55" />
        <path data-fill="ink" d="M14.85 6.8C20.13 6.5 20.47 6.77 20.15 12.06" />
      </g>
      <g data-part="target" opacity="0">
        <path data-fill="ink" d="M6.4 4.5h.05M10.29 4.5h.05" />
      </g>
    </AnimatedIcon>
  );
}
