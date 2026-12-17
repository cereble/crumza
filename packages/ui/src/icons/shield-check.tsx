import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Shield check, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ShieldCheckIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="shield-check">
      <g data-part="echo">
        <path d="M6.5 3.5h11A2.5 2.5 0 0 1 20 6v5.5c0 5-3.5 8.3-8 10-4.5-1.7-8-5-8-10V6a2.5 2.5 0 0 1 2.5-2.5z" />
      </g>
      <g data-part="burst">
        <path d="M17.75 2.04L18.75 0.31" />
        <path d="M23.5 12L25.5 12" />
        <path d="M17.75 21.96L18.75 23.69" />
        <path d="M6.25 21.96L5.25 23.69" />
        <path d="M0.5 12L-1.5 12" />
        <path d="M6.25 2.04L5.25 0.31" />
      </g>
      <g data-part="shield">
        <path
          data-fill="solid"
          d="M6.5 3.5h11A2.5 2.5 0 0 1 20 6v5.5c0 5-3.5 8.3-8 10-4.5-1.7-8-5-8-10V6a2.5 2.5 0 0 1 2.5-2.5z"
        />
        <path data-fill="cutout" data-part="tick" pathLength="1" d="M8.5 11.8l2.5 2.5 4.7-5.1" />
      </g>
    </AnimatedIcon>
  );
}

/** Shield check 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ShieldCheckIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="shield-check-2">
      <g data-part="twinkle-a">
        <path d="M21.5 2.2v2.6M20.2 3.5h2.6" />
      </g>
      <g data-part="twinkle-b">
        <path d="M2.5 19.4v2.2M1.4 20.5h2.2" />
      </g>
      <path data-fill="solid" data-part="ring" pathLength="1" d="M12 2.5a9.5 9.5 0 1 1 0 19 9.5 9.5 0 1 1 0-19" />
      <g data-part="inner">
        <path data-fill="hole" d="M12 6l5 2v3.5c0 3.2-2.2 5.4-5 6.5-2.8-1.1-5-3.3-5-6.5V8z" />
        <path data-part="tick" pathLength="1" d="M10 11.8l1.5 1.5 2.6-2.8" />
      </g>
    </AnimatedIcon>
  );
}

/** Shield check 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ShieldCheckIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="shield-check-3">
      <g data-part="spark">
        <path d="M21 1.7L21 -0.1" />
        <path d="M22.27 2.23L23.55 0.95" />
        <path d="M22.8 3.5L24.6 3.5" />
      </g>
      <g data-part="body">
        <path data-fill="solid" d="M15 4.5H5.5A2.5 2.5 0 0 0 3 7v4.5c0 5 3.2 8 7.5 9.5 4.3-1.5 7.5-4.5 7.5-9.5" />
        <path data-fill="cutout" data-part="tick-in" pathLength="1" d="M7 11.5l3.5 3.5 6.1-6.7" />
        <path data-part="tick-out" pathLength="1" d="M16.6 8.3 21 3.5" />
      </g>
    </AnimatedIcon>
  );
}
