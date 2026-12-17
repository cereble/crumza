import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Droplet, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function DropletIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="droplet">
      <g data-part="spray">
        <path d="M4.01 17.59L1.19 16.57" />
        <path d="M7.12 13.54L5.4 11.08" />
        <path d="M12 12L12 9" />
        <path d="M16.88 13.54L18.6 11.08" />
        <path d="M19.99 17.59L22.81 16.57" />
      </g>
      <g data-part="drop">
        <path
          data-fill="solid"
          d="M12 2.7C9.27 6.77 5.5 9.97 5.5 14A6.5 6.5 0 0 0 18.5 14C18.5 9.97 14.73 6.77 12 2.7z"
        />
        <g data-part="shine">
          <path data-fill="cutout" d="M8.5 14a3.5 3.5 0 0 0 3.5 3.5" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Droplet 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function DropletIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="droplet-2">
      <g data-part="crown">
        <path d="M8.31 14.92L5.86 13.2" />
        <path d="M10.58 13.23L9.64 10.38" />
        <path d="M13.42 13.23L14.36 10.38" />
        <path d="M15.69 14.92L18.14 13.2" />
      </g>
      <g data-part="bead">
        <circle data-fill="solid" cx="12" cy="11" r="1.1" />
      </g>
      <g data-part="drop">
        <path
          data-fill="solid"
          d="M12 2.5C10.66 4.55 8.8 6.22 8.8 8.2A3.2 3.2 0 0 0 15.2 8.2C15.2 6.22 13.34 4.55 12 2.5z"
        />
      </g>
      <g data-part="ring-1">
        <path d="M8.5 18a3.5 1.2 0 1 0 7 0a3.5 1.2 0 1 0 -7 0z" />
      </g>
      <g data-part="ring-2">
        <path d="M3 18a9 3.6 0 1 0 18 0a9 3.6 0 1 0 -18 0z" />
      </g>
    </AnimatedIcon>
  );
}

/** Droplet 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function DropletIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="droplet-3">
      <g data-part="twinkle">
        <path d="M3.5 4.8v2.4M2.3 6h2.4" />
        <path d="M15 21v2M14 22h2" />
      </g>
      <g data-part="big">
        <path
          data-fill="solid"
          d="M9.5 4C6.98 7.78 3.5 10.78 3.5 14.5A6 6 0 0 0 15.5 14.5C15.5 10.78 12.02 7.78 9.5 4z"
        />
        <path data-fill="cutout" d="M6.5 14.5a3 3 0 0 0 3 3" />
      </g>
      <g data-part="a">
        <path
          data-fill="solid"
          d="M19 3C17.95 4.62 16.5 5.95 16.5 7.5A2.5 2.5 0 0 0 21.5 7.5C21.5 5.95 20.05 4.62 19 3z"
        />
      </g>
      <g data-part="b">
        <path
          data-fill="solid"
          d="M19.5 14C18.7 15.3 17.6 16.42 17.6 17.6A1.9 1.9 0 0 0 21.4 17.6C21.4 16.42 20.3 15.3 19.5 14z"
        />
      </g>
    </AnimatedIcon>
  );
}
