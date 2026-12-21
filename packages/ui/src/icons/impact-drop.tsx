import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Impact drop. */
export function ImpactDropIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="impact-drop">
      <g data-part="fall">
        <path
          data-fill="ink"
          d="M3.48 4.44C5.21 6.06 6.15 8.34 7.48 8.34C8.96 8.34 10.13 4.84 11.6 4.84C13.42 4.84 13.8 10.85 15.18 14.51"
        />
        <path data-fill="ink" d="M10.35 12.14C12.42 13.3 14.23 14.84 15.18 14.51C16.13 14.18 17.05 11.95 18.32 9.63" />
      </g>
      <g data-part="ledge">
        <path data-fill="ink" d="M5.51 19.05H14.87" />
      </g>
      <g data-part="lip">
        <path data-fill="ink" d="M15.13 19.05H19.31" />
      </g>
    </AnimatedIcon>
  );
}
