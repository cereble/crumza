import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Umbrella, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function UmbrellaIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="umbrella">
      <g data-part="rain">
        <path d="M5 2.5v1.6M12 1v1.6M19 2.5v1.6" />
      </g>
      <g data-part="splash">
        <path d="M3 6.5 1.5 5.5M21 6.5l1.5-1M8 4.2 7 3M16 4.2l1-1.2" />
      </g>
      <g data-part="umbrella">
        <g data-part="canopy">
          <path data-fill="solid" d="M2.5 12a9.5 9.5 0 0 1 19 0z" />
        </g>
        <path d="M12 12v6.5a2 2 0 0 1-4 0" />
      </g>
    </AnimatedIcon>
  );
}

/** Umbrella 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function UmbrellaIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="umbrella-2">
      <g data-part="lift">
        <g data-part="spray">
          <path d="M1.8 10.5h-2.3M22.2 10.5h2.3M3.2 6.2 1.4 5M20.8 6.2 22.6 5" />
        </g>
        <path d="M12 12v6.5a2 2 0 0 0 4 0" />
        <path d="M12 3V1.8" />
        <g data-part="canopy">
          <path
            data-fill="solid"
            d="M3 12a9 9 0 0 1 18 0c-1-1.3-3.5-1.3-4.5 0-1-1.3-3.5-1.3-4.5 0-1-1.3-3.5-1.3-4.5 0-1-1.3-3.5-1.3-4.5 0z"
          />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Umbrella 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function UmbrellaIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="umbrella-3">
      <g data-part="gust">
        <path d="M0.5 4.5h5M-0.5 8h3.5" />
      </g>
      <g data-part="ground">
        <path d="M8.5 21h12.5" />
      </g>
      <g data-part="sand">
        <path d="M14.21 20.2L12.31 19.1" />
        <path d="M15.6 19.4L15.6 17.2" />
        <path d="M16.99 20.2L18.89 19.1" />
      </g>
      <g data-part="parasol">
        <path d="M11 11 15.6 21" />
        <g data-part="canopy">
          <path data-fill="solid" d="M3.75 14.38A8 8 0 0 1 18.25 7.62z" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
