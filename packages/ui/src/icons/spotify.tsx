import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Spotify, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function SpotifyIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="spotify">
      <g data-part="disc">
        <circle data-fill="solid" cx="12" cy="12" r="9.5" />
        <path data-fill="cutout" data-part="wave-a" pathLength="1" d="M7 9.3c3.5-1.1 7.5-.7 10.5 1" />
        <path data-fill="cutout" data-part="wave-b" pathLength="1" d="M7.6 12.6c2.9-.8 6-.5 8.4.9" />
        <path data-fill="cutout" data-part="wave-c" pathLength="1" d="M8.3 15.7c2.2-.5 4.4-.3 6.1.7" />
      </g>
    </AnimatedIcon>
  );
}
