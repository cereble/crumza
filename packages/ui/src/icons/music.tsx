import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Music, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function MusicIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="music">
      <g data-part="float">
        <path d="M3.75 7.5V4l2.25-.5" />
        <circle cx="2.75" cy="7.5" r="1" />
      </g>
      <g data-part="beat">
        <path d="M3 22h-2M21 22h2" />
      </g>
      <g data-part="notes">
        <path d="M9 17.5V6l10-2.25v11.5" />
        <circle data-fill="solid" cx="6.5" cy="17.5" r="2.5" />
        <circle data-fill="solid" cx="16.5" cy="15.25" r="2.5" />
      </g>
    </AnimatedIcon>
  );
}
