import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Server, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ServerIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="server">
      <g data-part="top">
        <rect data-fill="solid" x="3" y="3.5" width="18" height="7" rx="2" />
        <g data-part="led-a">
          <path data-fill="cutout" d="M7 7h.01" />
        </g>
        <path data-fill="cutout" data-part="bar-a" pathLength="1" d="M11 7h6" />
      </g>
      <g data-part="bottom">
        <rect data-fill="solid" x="3" y="13.5" width="18" height="7" rx="2" />
        <g data-part="led-b">
          <path data-fill="cutout" d="M7 17h.01" />
        </g>
        <path data-fill="cutout" data-part="bar-b" pathLength="1" d="M11 17h6" />
      </g>
    </AnimatedIcon>
  );
}
