import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Instagram, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function InstagramIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="instagram">
      <g data-part="flash">
        <path d="M20.5 1.9L20.5 -0.1" />
        <path d="M21.63 2.37L23.05 0.95" />
        <path d="M22.1 3.5L24.1 3.5" />
      </g>
      <g data-part="camera">
        <rect data-fill="solid" x="2.5" y="2.5" width="19" height="19" rx="5.5" />
        <g data-part="lens">
          <circle data-fill="hole" cx="12" cy="12" r="4.2" />
        </g>
        <g data-part="light">
          <path data-fill="cutout" d="M17.4 6.6h.01" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
