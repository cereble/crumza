import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Volume, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function VolumeIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="volume">
      <g data-part="speaker">
        <path data-fill="solid" d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" />
      </g>
      <g data-part="wave-1">
        <path d="M15.5 9a4 4 0 0 1 0 6" />
      </g>
      <g data-part="wave-2">
        <path d="M18.5 6.5a8 8 0 0 1 0 11" />
      </g>
    </AnimatedIcon>
  );
}

/** Volume 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function VolumeIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="volume-2">
      <g data-part="w3">
        <path d="M21 5.5a9.5 9.5 0 0 1 0 13" />
      </g>
      <g data-part="w2">
        <path d="M19.8 7.5a6.5 6.5 0 0 1 0 9" />
      </g>
      <g data-part="w1">
        <path d="M18.5 9.5a4 4 0 0 1 0 5" />
      </g>
      <g data-part="horn">
        <path d="M7.5 15.3v3.2a1.5 1.5 0 0 0 3 0v-1.6" />
        <path data-fill="solid" d="M3.5 10v4a1 1 0 0 0 1 1H7l8.5 4.5v-15L7 9H4.5a1 1 0 0 0-1 1z" />
      </g>
    </AnimatedIcon>
  );
}

/** Volume 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function VolumeIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="volume-3">
      <g data-part="zap">
        <path d="M19.35 3.54L17.59 2.06" />
        <path d="M20.5 3L20.5 0.7" />
        <path d="M21.65 3.54L23.41 2.06" />
      </g>
      <g data-part="spk">
        <path data-fill="solid" d="M3 9.5h2.8L10 6v12l-4.2-3.5H3z" />
      </g>
      <g data-part="b1">
        <path d="M13.5 14.5v3.5" />
      </g>
      <g data-part="b2">
        <path d="M17 11v7" />
      </g>
      <g data-part="b3">
        <path d="M20.5 7v11" />
      </g>
    </AnimatedIcon>
  );
}
