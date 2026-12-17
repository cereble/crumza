import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Store, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function StoreIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="store">
      <g data-part="open">
        <path d="M10.74 1.7L9.71 0.22" />
        <path d="M12 1.3L12 -0.5" />
        <path d="M13.26 1.7L14.29 0.22" />
      </g>
      <g data-part="store">
        <path data-fill="solid" d="M5 12.5v7a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-7" />
        <g data-part="door">
          <path data-fill="hole" d="M10 20.5V16a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v4.5" />
        </g>
        <g data-part="awning">
          <path data-fill="solid" d="M4.5 3.5h15L21 9a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0z" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
