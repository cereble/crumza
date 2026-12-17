import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Cloud rain, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function CloudRainIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cloud-rain">
      <g data-part="splash">
        <path d="M6.3 22.8l-.9-.9M8.7 22.8l.9-.9M10.3 22.8l-.9-.9M12.7 22.8l.9-.9M14.3 22.8l-.9-.9M16.7 22.8l.9-.9" />
      </g>
      <g data-part="d1">
        <path d="M8.5 16.5l-1 5" />
      </g>
      <g data-part="d2">
        <path d="M12.5 16.5l-1 5" />
      </g>
      <g data-part="d3">
        <path d="M16.5 16.5l-1 5" />
      </g>
      <g data-part="cloud">
        <path data-fill="solid" d="M7 13.5A3.5 3.5 0 1 1 9.06 7.17A5.5 5.5 0 1 1 14.5 13.5z" />
      </g>
    </AnimatedIcon>
  );
}

/** Cloud rain 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function CloudRainIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cloud-rain-2">
      <g data-part="ripple">
        <path d="M8.5 23h7" />
      </g>
      <g data-part="splash">
        <path d="M10.62 21.84L9.09 20.56" />
        <path d="M12 21.2L12 19.2" />
        <path d="M13.38 21.84L14.91 20.56" />
      </g>
      <g data-part="s1">
        <path d="M6 14.5v2.5" />
      </g>
      <g data-part="s2">
        <path d="M18 14.5v2.5" />
      </g>
      <g data-part="drop">
        <path data-fill="solid" d="M12 13.5c1.7 2 3 3.4 3 5a3 3 0 0 1-6 0c0-1.6 1.3-3 3-5z" />
      </g>
      <g data-part="cloud">
        <path
          data-fill="solid"
          d="M6.5 11.5A3.25 3.25 0 1 1 7.68 5.22A4.5 4.5 0 0 1 16.32 5.22A3.25 3.25 0 1 1 17.5 11.5z"
        />
      </g>
    </AnimatedIcon>
  );
}

/** Cloud rain 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function CloudRainIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cloud-rain-3">
      <g data-part="ring">
        <path d="M2.5 19.75a9.5 3 0 1 0 19 0a9.5 3 0 1 0-19 0z" />
      </g>
      <g data-part="crown">
        <path d="M8.2 16.6l-.8-1.6M12 16.2v-1.8M15.8 16.6l.8-1.6" />
      </g>
      <g data-part="drift">
        <g data-part="d1">
          <path d="M8 12v2.5" />
        </g>
        <g data-part="d2">
          <path d="M12 13v2.5" />
        </g>
        <g data-part="d3">
          <path d="M16 12v2.5" />
        </g>
        <g data-part="cloud">
          <path data-fill="solid" d="M7.5 9.5A3 3 0 1 1 9.29 4.1A3.5 3.5 0 0 1 15.71 4.11A2.75 2.75 0 1 1 16.5 9.5z" />
        </g>
      </g>
      <g data-part="puddle">
        <path data-fill="solid" d="M4.5 19.75a7.5 2.25 0 1 0 15 0a7.5 2.25 0 1 0-15 0z" />
      </g>
    </AnimatedIcon>
  );
}
