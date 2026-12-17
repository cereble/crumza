import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Mountain, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function MountainIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="mountain">
      <g data-part="rock-l">
        <path d="M4 9h.01" />
      </g>
      <g data-part="rock-r">
        <path d="M19.5 10.5h.01" />
      </g>
      <g data-part="peaks">
        <path data-fill="solid" d="M2 19.5 9 4l5.5 9.5 2.5-3.5 5 9.5z" />
        <path data-fill="cutout" data-part="snow" pathLength="1" d="M6.3 10 8 11.8l1.4-1.6 1.5 1.6 1.6-1.8" />
      </g>
    </AnimatedIcon>
  );
}

/** Mountain 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function MountainIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="mountain-2">
      <g data-part="shine">
        <path d="M12 0.5v2.6M10.7 1.8h2.6" />
      </g>
      <g data-part="peak">
        <path data-fill="solid" d="M2.5 20.5L10.6 5.4a1.6 1.6 0 0 1 2.8 0l8.1 15.1z" />
        <path data-fill="cutout" data-part="trail" pathLength="1" d="M9.5 20.5c4-1 4.5-3 2-4.3s-2-3.2.5-4.7" />
      </g>
    </AnimatedIcon>
  );
}

/** Mountain 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function MountainIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="mountain-3">
      <g data-part="stars">
        <path d="M4.5 2.9v2.2M3.4 4h2.2" />
        <path d="M19.5 2.6v1.8M18.6 3.5h1.8" />
        <path d="M12 2.5h.01" />
      </g>
      <g data-part="sun">
        <g data-part="beams">
          <path d="M7.77 5.75L5.89 5.42" />
          <path d="M9.24 3.21L8.01 1.75" />
          <path d="M12 2.2L12 0.3" />
          <path d="M14.76 3.21L15.99 1.75" />
          <path d="M16.23 5.75L18.11 5.42" />
        </g>
        <circle data-fill="solid" cx="12" cy="6.5" r="2.5" />
      </g>
      <g data-part="range">
        <path data-fill="solid" d="M2 19.5 7 7l5 8.5L17 7l5 12.5z" />
      </g>
    </AnimatedIcon>
  );
}
