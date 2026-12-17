import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Bike, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function BikeIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="bike">
      <g data-part="dust">
        <path d="M17.2 18.75L15.47 17.75" />
        <path d="M18.5 18L18.5 16" />
        <path d="M19.8 18.75L21.53 17.75" />
      </g>
      <g data-part="bike">
        <circle cx="5.5" cy="15.5" r="3.5" />
        <g data-part="wheel">
          <circle cx="18.5" cy="15.5" r="3.5" />
          <g data-part="whirl">
            <path d="M18.5 14.8L18.5 13.3M19.2 15.5L20.7 15.5M18.5 16.2L18.5 17.7M17.8 15.5L16.3 15.5" />
          </g>
        </g>
        <path d="M5.5 15.5 9.5 8.5M5.5 15.5h6" />
        <path data-fill="solid" d="M9.5 8.5 11.5 15.5 16 8.5z" />
        <path d="M16 8.5l2.5 7" />
        <path d="M16 8.5 15.2 6h2.3" />
        <path d="M9.5 8.5 9 6.5M7.5 6.5h3.5" />
      </g>
    </AnimatedIcon>
  );
}

/** Bike 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function BikeIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="bike-2">
      <g data-part="wind">
        <path d="M4 5h-3.5M3 9h-4" />
      </g>
      <g data-part="skid">
        <path d="M21.2 19.29L22.2 17.56" />
        <path d="M21.77 19.91L23.58 19.06" />
        <path d="M21.88 20.74L23.85 21.09" />
      </g>
      <g data-part="ride">
        <circle cx="5.5" cy="17" r="3.5" />
        <circle cx="18.5" cy="17" r="3.5" />
        <g data-part="whirl-a">
          <path d="M5.5 16.3L5.5 14.8M6.2 17L7.7 17M5.5 17.7L5.5 19.2M4.8 17L3.3 17" />
        </g>
        <g data-part="whirl-b">
          <path d="M18.5 16.3L18.5 14.8M19.2 17L20.7 17M18.5 17.7L18.5 19.2M17.8 17L16.3 17" />
        </g>
        <g data-part="rider">
          <path d="M12 17v-3.5L8.5 10.5l4-3.3 2.2 3.3h2.8" />
          <g data-part="head">
            <circle data-fill="solid" cx="15" cy="4.5" r="1.5" />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Bike 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function BikeIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="bike-3">
      <g data-part="bang">
        <path d="M22.24 18.02L21.89 16.05" />
        <path d="M23.46 18.35L24.75 16.82" />
        <path d="M24 19.5L26 19.5" />
      </g>
      <g data-part="dust">
        <path d="M5.68 19.32L3.99 18.71" />
        <path d="M7 18.4L7 16.6" />
        <path d="M8.32 19.32L10.01 18.71" />
      </g>
      <g data-part="roll">
        <path d="M14.5 6.5v-3h3" />
        <path d="M14.5 3.5C8.5 3.5 4.5 8 4.5 15.5" />
        <g data-part="tail">
          <circle data-fill="solid" cx="4.5" cy="17.5" r="2" />
        </g>
        <circle data-fill="solid" cx="14.5" cy="13" r="6.5" />
        <g data-part="spokes">
          <path
            data-fill="cutout"
            d="M14.5 11.4L14.5 8.8M15.89 12.2L18.14 10.9M15.89 13.8L18.14 15.1M14.5 14.6L14.5 17.2M13.11 13.8L10.86 15.1M13.11 12.2L10.86 10.9"
          />
        </g>
      </g>
    </AnimatedIcon>
  );
}
