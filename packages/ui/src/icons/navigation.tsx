import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Navigation, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function NavigationIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="navigation">
      <g data-part="ping-1">
        <circle cx="12" cy="13" r="4.5" />
      </g>
      <g data-part="ping-2">
        <circle cx="12" cy="13" r="4.5" />
      </g>
      <g data-part="dash">
        <path d="M9 22.5V25M15 22.5V25" />
      </g>
      <g data-part="pointer">
        <path data-fill="solid" d="M12 2.5 19.500 20.500 12 17 4.500 20.500z" />
      </g>
    </AnimatedIcon>
  );
}

/** Navigation 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function NavigationIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="navigation-2">
      <g data-part="ticks">
        <path d="M12 1.2L12 -0.8" />
        <path d="M22.8 12L24.8 12" />
        <path d="M12 22.8L12 24.8" />
        <path d="M1.2 12L-0.8 12" />
      </g>
      <g data-part="toss">
        <circle data-fill="solid" cx="12" cy="12" r="9" />
        <g data-part="needle">
          <path data-fill="hole" d="M15.500 8.500 13.500 13.500 8.500 15.500 10.500 10.500z" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Navigation 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function NavigationIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="navigation-3">
      <g data-part="ripple">
        <circle cx="5" cy="19" r="2" />
      </g>
      <g data-part="flash">
        <path d="M18.5 0.3L18.5 -1.7" />
        <path d="M22.18 1.82L23.59 0.41" />
        <path d="M23.7 5.5L25.7 5.5" />
      </g>
      <path
        data-part="route"
        pathLength="1"
        d="M5 16.500c0-3.500 1.500-4.500 4.500-4.500 2.500 0 3.500-1 4.500-2.500"
      />
      <g data-part="start">
        <circle data-fill="solid" cx="5" cy="19" r="2" />
      </g>
      <g data-part="pointer">
        <path data-fill="solid" d="M21.500 2.500 12.500 6.500 16 8l1.500 3.500z" />
      </g>
    </AnimatedIcon>
  );
}
