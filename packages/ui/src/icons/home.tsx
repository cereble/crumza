import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Home, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function HomeIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="home">
      <g data-part="house">
        <path data-fill="solid" d="M4 10.6 12 4l8 6.6V18a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 18z" />
        <g data-part="door">
          <path data-fill="hole" d="M9.75 20.5v-4.75a1.25 1.25 0 0 1 1.25-1.25h2a1.25 1.25 0 0 1 1.25 1.25v4.75" />
        </g>
      </g>
      <g data-part="dust-l">
        <path d="M4.5 20.5c-1.2-.2-2 .3-2.4 1.2" />
      </g>
      <g data-part="dust-r">
        <path d="M19.5 20.5c1.2-.2 2 .3 2.4 1.2" />
      </g>
    </AnimatedIcon>
  );
}

/** Home 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function HomeIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="home-2">
      <g data-part="puff">
        <path d="M10.27 9L7.24 7.25" />
        <path d="M11 8.27L9.25 5.24" />
        <path d="M12 8L12 4.5" />
        <path d="M13 8.27L14.75 5.24" />
        <path d="M13.73 9L16.76 7.25" />
      </g>
      <g data-part="body">
        <path data-fill="solid" d="M5.5 9.4V18a2.5 2.5 0 0 0 2.5 2.5h8a2.5 2.5 0 0 0 2.5-2.5V9.4" />
        <g data-part="win">
          <rect data-fill="hole" x="10" y="12.5" width="4" height="4" rx="1" />
        </g>
      </g>
      <g data-part="roof">
        <path data-fill="solid" d="M3 11 12 3.5l9 7.5" />
      </g>
    </AnimatedIcon>
  );
}

/** Home 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function HomeIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="home-3">
      <g data-part="gust">
        <path d="M8.5 21.5v2M12 22v2.5M15.5 21.5v2" />
      </g>
      <g data-part="dust-l">
        <path d="M5 20.5c-1.3-.2-2.2.3-2.6 1.3" />
      </g>
      <g data-part="dust-r">
        <path d="M19 20.5c1.3-.2 2.2.3 2.6 1.3" />
      </g>
      <g data-part="jump">
        <g data-part="house">
          <path
            data-fill="solid"
            d="M12 3.6l7.6 6.3a2 2 0 0 1 .7 1.5v7.1a2 2 0 0 1-2 2H5.7a2 2 0 0 1-2-2v-7.1a2 2 0 0 1 .7-1.5z"
          />
          <g data-part="win">
            <circle data-fill="hole" cx="12" cy="13.5" r="2.6" />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}
