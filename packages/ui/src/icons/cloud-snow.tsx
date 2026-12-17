import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Cloud snow, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function CloudSnowIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cloud-snow">
      <g data-part="cloud">
        <path data-fill="solid" d="M16.13 12.5H9.75A5.25 5.25 0 1 1 14.78 5.75H16.13A3.38 3.38 0 1 1 16.13 12.5z" />
      </g>
      <g data-part="flake-1">
        <path d="M8.5 14.8L8.5 19.2M6.59 15.9L10.41 18.1M10.41 15.9L6.59 18.1" />
      </g>
      <g data-part="flake-2">
        <path d="M15.5 16.3L15.5 20.7M13.59 17.4L17.41 19.6M17.41 17.4L13.59 19.6" />
      </g>
    </AnimatedIcon>
  );
}

/** Cloud snow 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function CloudSnowIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cloud-snow-2">
      <g data-part="cloud">
        <path data-fill="solid" d="M16.13 12.5H9.75A5.25 5.25 0 1 1 14.78 5.75H16.13A3.38 3.38 0 1 1 16.13 12.5z" />
      </g>
      <g data-part="snow">
        <path d="M8 15h.01" />
        <path d="M12 17h.01" />
        <path d="M16 15h.01" />
      </g>
      <g data-part="drift">
        <path data-fill="solid" d="M3.5 21.5c1-2 3.5-2.8 5.5-1.6 2-2.4 5.8-2.6 8 -.4 1.4-.2 2.7.6 3.5 2z" />
      </g>
    </AnimatedIcon>
  );
}

/** Cloud snow 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function CloudSnowIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cloud-snow-3">
      <g data-part="flake">
        <path d="M12 2.5L12 21.5M3.77 7.25L20.23 16.75M20.23 7.25L3.77 16.75" />
        <g data-part="tips">
          <path d="M14 4.6L12 7L10 4.6M19.41 10.03L16.33 9.5L17.41 6.57M17.41 17.43L16.33 14.5L19.41 13.97M10 19.4L12 17L14 19.4M4.59 13.97L7.67 14.5L6.59 17.43M6.59 6.57L7.67 9.5L4.59 10.03" />
        </g>
      </g>
      <g data-part="glints">
        <path d="M4 3.3v2.4M2.8 4.5h2.4" />
        <path d="M20 18.3v2.4M18.8 19.5h2.4" />
        <path d="M20.5 5h.01" />
        <path d="M3.5 19h.01" />
      </g>
    </AnimatedIcon>
  );
}
