import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Trophy, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function TrophyIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="trophy">
      <g data-part="shine">
        <path d="M3.77 3.25L2.04 2.25" />
        <path d="M7.25 -0.23L6.25 -1.96" />
        <path d="M12 -1.5L12 -3.5" />
        <path d="M16.75 -0.23L17.75 -1.96" />
        <path d="M20.23 3.25L21.96 2.25" />
      </g>
      <g data-part="twinkle-l">
        <path d="M2.5 13.8v2.4M1.3 15h2.4" />
      </g>
      <g data-part="twinkle-r">
        <path d="M21.5 12.9v2.2M20.4 14h2.2" />
      </g>
      <g data-part="trophy">
        <path d="M7 5.5H4.5a1 1 0 0 0-1 1V7A3.5 3.5 0 0 0 7 10.5M17 5.5h2.5a1 1 0 0 1 1 1V7a3.5 3.5 0 0 1-3.5 3.5" />
        <path d="M12 14v3.5" />
        <rect data-fill="solid" x="8" y="17.5" width="8" height="3" rx="1" />
        <path data-fill="solid" d="M7 3.5h10V9A5 5 0 0 1 7 9z" />
        <path data-fill="cutout" d="M9.75 6v2.75a2.25 2.25 0 0 0 .9 1.8" />
      </g>
    </AnimatedIcon>
  );
}
