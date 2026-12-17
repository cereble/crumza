import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Ship, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ShipIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="ship">
      <g data-part="puff-1">
        <circle cx="11" cy="1.5" r="1.2" />
      </g>
      <g data-part="puff-2">
        <circle cx="11" cy="1.5" r="1.2" />
      </g>
      <g data-part="puff-3">
        <circle cx="11" cy="1.5" r="1.2" />
      </g>
      <g data-part="wake">
        <path d="M1.5 12.5H-1M2.5 15.5H.5" />
      </g>
      <g data-part="boat">
        <g data-part="funnel">
          <path data-fill="solid" d="M9.5 7V3.5h3V7" />
        </g>
        <path d="M6.5 11V8a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v3" />
        <path data-fill="solid" d="M2.5 11H22l-3 5.2a1.5 1.5 0 0 1-1.3.8H6.3a1.5 1.5 0 0 1-1.4-1z" />
      </g>
      <path
        data-part="wave"
        pathLength="1"
        d="M2 21c1.7 0 1.7-1 3.3-1s1.7 1 3.4 1 1.6-1 3.3-1 1.7 1 3.3 1 1.7-1 3.4-1 1.6 1 3.3 1"
      />
    </AnimatedIcon>
  );
}

/** Ship 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ShipIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="ship-2">
      <g data-part="gust">
        <path d="M1 5h4M-.5 8.5H3" />
      </g>
      <g data-part="swell">
        <path d="M3 23.5c2.5-1.8 5.5-1.8 8 0s5.5 1.8 8 0" />
      </g>
      <g data-part="spray">
        <path d="M22.25 17.2L23.3 15.38" />
        <path d="M22.86 17.87L24.76 16.98" />
        <path d="M22.98 18.76L25.05 19.13" />
      </g>
      <g data-part="boat">
        <path d="M11 14v3" />
        <g data-part="sail">
          <path data-fill="solid" d="M11 2.5 20.5 14h-17z" />
          <path data-fill="cutout" d="M11 3.5V14" />
        </g>
        <path data-fill="solid" d="M2.5 17h19c-.6 2.5-2.2 4-4.5 4H7c-2.3 0-3.9-1.5-4.5-4z" />
      </g>
    </AnimatedIcon>
  );
}

/** Ship 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ShipIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="ship-3">
      <g data-part="spray-l">
        <path d="M4.5 18.5c-1.6-.4-2.7-1.4-3.2-3M3 21H.8" />
      </g>
      <g data-part="spray-r">
        <path d="M19.5 18.5c1.6-.4 2.7-1.4 3.2-3M21 21h2.2" />
      </g>
      <g data-part="ship">
        <path d="M12 4.5V2" />
        <path d="M6.5 10.9V6A1.5 1.5 0 0 1 8 4.5h8A1.5 1.5 0 0 1 17.5 6v4.9" />
        <path data-fill="solid" d="M12 8.5l8 3.5c0 2.4-.7 4.5-2 6.3H6c-1.3-1.8-2-3.900-2-6.3z" />
        <path data-fill="cutout" d="M12 8.5V14" />
      </g>
      <g data-part="sea">
        <path d="M3 22c1.5 0 1.5-.8 3-.8s1.5.8 3 .8 1.5-.8 3-.8 1.5.8 3 .8 1.5-.8 3-.8 1.5.8 3 .8" />
      </g>
    </AnimatedIcon>
  );
}
