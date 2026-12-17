import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Wind, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function WindIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="wind">
      <g data-part="motes">
        <path d="M2 14h3M7 20h2" />
      </g>
      <g data-part="g1">
        <path data-part="w1" pathLength="1" d="M3.5 8H12a2.5 2.5 0 1 0-2.5-2.5" />
      </g>
      <g data-part="g2">
        <path data-part="w2" pathLength="1" d="M2 12h16a3 3 0 1 0-3-3" />
      </g>
      <g data-part="g3">
        <path data-part="w3" pathLength="1" d="M4.5 16H14a2.5 2.5 0 1 1-2.5 2.5" />
      </g>
    </AnimatedIcon>
  );
}

/** Wind 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function WindIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="wind-2">
      <g data-part="motes">
        <path d="M3 9h.01" />
        <path d="M6.5 21h.01" />
      </g>
      <path data-part="swirl" pathLength="1" d="M2.5 13H14a4.5 4.5 0 1 0-4.5-4.5a2.25 2.25 0 0 0 4.5 0" />
      <path data-part="breeze" pathLength="1" d="M4.5 17H12" />
      <g data-part="leaf">
        <path d="M15 20.5l-1.2 1.2" />
        <path data-fill="solid" d="M15 20.5c0-3.5 2-5.5 6-5.5 0 3.5-2 5.5-6 5.5z" />
        <path data-fill="cutout" d="M16.4 19.1l2.6-2.4" />
      </g>
    </AnimatedIcon>
  );
}

/** Wind 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function WindIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="wind-3">
      <g data-part="gust">
        <path d="M8 1.5h7M11 15.5h7" />
      </g>
      <g data-part="mast">
        <path d="M5 3v18.5M3 21.5h4" />
        <g data-part="sock">
          <path data-fill="solid" d="M5 4.5 20.5 8v3.5L5 12z" />
          <path data-fill="cutout" d="M10 5.6v6.2M15 6.8v4.9" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
