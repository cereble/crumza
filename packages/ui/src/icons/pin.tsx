import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Pin, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function PinIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="pin">
      <g data-part="ring">
        <circle cx="3.58" cy="20.42" r="2" />
      </g>
      <g data-part="chips">
        <path d="M1.46 18.3L0.04 16.88" />
        <path d="M5.7 22.54L7.12 23.96" />
      </g>
      <g data-part="stab">
        <g data-part="twirl">
          <path d="M9.94 14.06L3.58 20.42" />
          <path
            data-fill="solid"
            d="M16.3 4.16L12.06 8.4L6.76 8.76L5.7 9.82L14.18 18.3L15.24 17.24L15.6 11.94L19.84 7.7z"
          />
          <path d="M15.24 3.1L20.9 8.76" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Pin 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function PinIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="pin-2">
      <g data-part="tap">
        <path d="M8.36 2.4L6.8 1.5" />
        <path d="M10.56 0.55L9.95 -1.14" />
        <path d="M13.44 0.55L14.05 -1.14" />
        <path d="M15.64 2.4L17.2 1.5" />
      </g>
      <g data-part="note">
        <path
          data-fill="solid"
          d="M5.5 9.5h13A1.5 1.5 0 0 1 20 11v6l-4.5 4.5h-10A1.5 1.5 0 0 1 4 20v-9a1.5 1.5 0 0 1 1.5-1.5z"
        />
        <path data-fill="cutout" d="M20 17h-3a1.5 1.5 0 0 0-1.5 1.5v3" />
        <path data-fill="cutout" data-part="line" pathLength="1" d="M7.5 16h5" />
      </g>
      <g data-part="pin">
        <path data-fill="cutout" d="M12 7v4.5" />
        <circle data-fill="solid" cx="12" cy="4.5" r="2.4" />
      </g>
    </AnimatedIcon>
  );
}

/** Pin 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function PinIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="pin-3">
      <g data-part="knock">
        <path d="M8.62 2.14L7.68 0.38" />
        <path d="M12 1.3L12 -0.7" />
        <path d="M15.38 2.14L16.32 0.38" />
      </g>
      <g data-part="dust">
        <path d="M9.23 14.9L7.5 13.9" />
        <path d="M14.77 14.9L16.5 13.9" />
      </g>
      <g data-part="ground-l">
        <path d="M3 16.5h5.5" />
      </g>
      <g data-part="ground-r">
        <path d="M15.5 16.5H21" />
      </g>
      <g data-part="tack">
        <path data-fill="solid" d="M4.5 8.5a7.5 5 0 0 1 15 0H14l-2 12.5-2-12.5z" />
      </g>
    </AnimatedIcon>
  );
}
