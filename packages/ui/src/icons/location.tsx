import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Location, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function LocationIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="location">
      <g data-part="ripple-1">
        <ellipse cx="12" cy="21" rx="4.2" ry="1.3" />
      </g>
      <g data-part="ripple-2">
        <ellipse cx="12" cy="21" rx="4.2" ry="1.3" />
      </g>
      <g data-part="pin">
        <path data-fill="solid" d="M12 21s-6.75-5.3-6.75-10.75a6.75 6.75 0 0 1 13.5 0C18.75 15.7 12 21 12 21z" />
        <g data-part="dot">
          <circle data-fill="hole" cx="12" cy="10.25" r="2.5" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Location 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function LocationIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="location-2">
      <g data-part="ping">
        <circle cx="12" cy="12" r="6.5" />
      </g>
      <g data-part="ping-2">
        <circle cx="12" cy="12" r="6.5" />
      </g>
      <g data-part="ticks">
        <path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3" />
      </g>
      <g data-part="ring">
        <circle data-fill="solid" cx="12" cy="12" r="6.5" />
      </g>
      <g data-part="dot">
        <circle data-fill="hole" cx="12" cy="12" r="2" />
      </g>
    </AnimatedIcon>
  );
}

/** Location 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function LocationIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="location-3">
      <g data-part="ripple">
        <ellipse cx="12" cy="20.5" rx="4.5" ry="1.3" />
      </g>
      <g data-part="sparks">
        <path d="M8 19 6.2 17.8M16 19l1.8-1.2" />
      </g>
      <g data-part="ground">
        <path d="M8 20.5h8" />
      </g>
      <g data-part="pin">
        <g data-part="turn">
          <path d="M12 12.5v8" />
          <g data-part="head">
            <circle data-fill="solid" cx="12" cy="8" r="4.5" />
            <circle data-fill="hole" cx="12" cy="8" r="1.5" />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}
