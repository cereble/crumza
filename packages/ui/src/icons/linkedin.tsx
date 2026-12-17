import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** LinkedIn, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function LinkedinIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="linkedin">
      <g data-part="tile">
        <rect data-fill="solid" x="2.5" y="2.5" width="19" height="19" rx="4" />
        <g data-part="i-dot">
          <path data-fill="cutout" d="M7.5 7.5h.01" />
        </g>
        <path data-fill="cutout" d="M7.5 11v6" />
        <path data-fill="cutout" data-part="n" pathLength="1" d="M11.5 17v-6v2.75a2.75 2.75 0 0 1 5.5 0V17" />
      </g>
    </AnimatedIcon>
  );
}
