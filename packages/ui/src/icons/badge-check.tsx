import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Badge check, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function BadgeCheckIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="badge-check">
      <g data-part="sparks">
        <path d="M3 2.8v2.4M1.8 4h2.4" />
        <path d="M21 18.8v2.4M19.8 20h2.4" />
      </g>
      <g data-part="badge">
        <path data-fill="solid" d="M12 2.5l8.2 4.75v9.5L12 21.5l-8.2-4.75v-9.5z" />
      </g>
      <path data-fill="cutout" data-part="tick" pathLength="1" d="M8.5 12.2l2.4 2.4 4.6-4.8" />
    </AnimatedIcon>
  );
}
