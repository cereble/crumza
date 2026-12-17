import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Plane, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function PlaneIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="plane">
      <g data-part="streaks">
        <path d="M4 1v3.5M20 3.5V7M7.5 -2.5V0M18 15.5v3M5.5 18v3" />
      </g>
      <g data-part="fly">
        <g data-part="vapour">
          <path d="M10.4 24v3M13.6 24v3" />
        </g>
        <g data-part="roll">
          <path
            data-fill="solid"
            d="M12 2.5c.9 0 1.6 1.3 1.6 3v3.7l7.9 4.6v2l-7.9-1.8v4l2.9 2.2v1.6L12 20.7l-4.5 1.1v-1.6l2.9-2.2v-4l-7.9 1.8v-2l7.9-4.6V5.5c0-1.7.7-3 1.6-3z"
          />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Plane 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function PlaneIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="plane-2">
      <path data-part="runway" pathLength="1" d="M3 20.5h18" />
      <g data-part="dust">
        <circle cx="6.5" cy="18.6" r="1" />
        <circle cx="3.8" cy="17.6" r="0.8" />
      </g>
      <g data-part="jet">
        <path d="M13.29 9.06L10.46 6.83" />
        <path
          data-fill="solid"
          d="M2.7 8.83L4.6 8.21L8.53 10.61L16.62 7.98C18.52 7.36 20.67 7.51 21.04 8.65C21.32 9.5 20.27 10.48 18.65 11L7.71 14.56L4.62 13.14z"
        />
        <path data-fill="solid" d="M14.56 12.33L11.89 17.72L10.28 18.24L10.85 13.54" />
      </g>
    </AnimatedIcon>
  );
}

/** Plane 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function PlaneIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="plane-3">
      <g data-part="warp">
        <path d="M12 2L12 -1" />
        <path d="M21.09 7.25L23.69 5.75" />
        <path d="M21.09 17.75L23.69 19.25" />
        <path d="M12 23L12 26" />
        <path d="M2.91 17.75L0.31 19.25" />
        <path d="M2.91 7.25L0.31 5.75" />
      </g>
      <g data-part="plane">
        <path d="M12 9.3V4M8.8 6.5h6.4" />
        <path d="M8.9 13.6 2 12.3M15.1 13.6 22 12.3" />
        <circle data-fill="solid" cx="5.5" cy="15.2" r="1.4" />
        <circle data-fill="solid" cx="18.5" cy="15.2" r="1.4" />
        <g data-part="gear">
          <path d="M12 15.7v3.8M10.5 19.5h3" />
        </g>
        <circle data-fill="solid" cx="12" cy="12.5" r="3.2" />
      </g>
    </AnimatedIcon>
  );
}
