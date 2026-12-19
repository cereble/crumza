import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Playlist. */
export function PlaylistIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="playlist">
      <path data-part="bass" d="M3.75 5.25H11.53" />
      <path data-part="middle" d="M3.75 9.8H9.93" />
      <path data-part="treble" d="M3.75 15.75H7.15" />
      <g data-part="beat" data-fill="ink">
        <path d="M17.05 17.03V9.67C17.05 7.64 17.63 7.23 19.34 6.82L20.74 6.48" />
        <path
          data-fill="solid"
          d="M17.05 17.03C17.05 19.08 15.86 20.32 13.81 20.32C12.22 20.32 11.23 19.48 11.23 17.95C11.23 15.96 12.51 14.72 14.46 14.72C16.08 14.72 17.05 15.56 17.05 17.03Z"
        />
      </g>
    </AnimatedIcon>
  );
}
