import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Flag, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function FlagIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="flag">
      <g data-part="pole">
        <path d="M5 21V3.5" />
      </g>
      <g data-part="flag">
        <path data-fill="solid" d="M5 4.5h12l-2.5 4 2.5 4H5" />
      </g>
      <g data-part="star">
        <path d="M20 1.6v2.8M18.6 3h2.8" />
      </g>
    </AnimatedIcon>
  );
}

/** Flag 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function FlagIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="flag-2">
      <g data-part="gust">
        <path d="M19 3.5h3M20 7h2.5" />
      </g>
      <g data-part="dust">
        <path d="M3.5 21.5H1.5M8.5 21.5h2" />
      </g>
      <g data-part="pole">
        <path d="M6 21.5V3" />
        <g data-part="pennant">
          <path data-fill="solid" d="M6 4l12.5 4.5L6 13z" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Flag 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function FlagIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="flag-3">
      <g data-part="crack">
        <path d="M2.09 1.9L0.36 0.9" />
        <path d="M3.25 0.93L2.56 -0.95" />
        <path d="M4.75 0.93L5.44 -0.95" />
        <path d="M5.91 1.9L7.64 0.9" />
      </g>
      <g data-part="gust">
        <path d="M21.5 5.5h2M21 10.5h2.5" />
      </g>
      <path data-part="pole" pathLength="1" d="M4 22V3" />
      <g data-part="hoist">
        <g data-part="cloth">
          <path data-fill="solid" d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
