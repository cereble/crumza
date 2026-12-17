import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Map, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function MapIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="map">
      <g data-part="spark">
        <path d="M3 1.3v2.4M1.8 2.5h2.4" />
        <path d="M21.5 20.4v2.2M20.4 21.5h2.2" />
      </g>
      <g data-part="map">
        <g data-part="left">
          <path data-fill="solid" d="M3 6.5 9 3.5v14l-6 3z" />
        </g>
        <g data-part="right">
          <path data-fill="solid" d="M15 6.5l6-3v14l-6 3z" />
        </g>
        <path data-fill="solid" d="M9 3.5l6 3v14l-6-3z" />
        <path data-fill="cutout" d="M9 3.5v14M15 6.5v14" />
      </g>
    </AnimatedIcon>
  );
}

/** Map 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function MapIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="map-2">
      <g data-part="sheet">
        <rect data-fill="solid" x="3" y="4" width="18" height="16" rx="2.5" />
        <path
          data-fill="cutout"
          data-part="trail"
          pathLength="1"
          d="M7 16.500h2.500a2.500 2.500 0 0 0 2.500-2.500v-1"
        />
        <g data-part="burst">
          <path data-fill="cutout" d="M16 5.6L16 4" />
          <path data-fill="cutout" d="M18.94 7.3L20.33 6.5" />
          <path data-fill="cutout" d="M18.94 10.7L20.33 11.5" />
          <path data-fill="cutout" d="M16 12.4L16 14" />
          <path data-fill="cutout" d="M13.06 10.7L11.67 11.5" />
          <path data-fill="cutout" d="M13.06 7.3L11.67 6.5" />
        </g>
        <g data-part="mark">
          <path data-fill="cutout" d="M14.500 7.500l3 3M17.500 7.500l-3 3" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Map 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function MapIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="map-3">
      <g data-part="glint">
        <path d="M15.5 7.1v2.8M14.1 8.5h2.8" />
      </g>
      <g data-part="scroll">
        <g data-part="sheet">
          <path d="M6 6h12M6 18h12" />
          <path
            data-part="route"
            pathLength="1"
            d="M8.500 15.500c0-2.500 1.500-3.500 3.500-3.500s3.500-1 3.500-3.500"
          />
        </g>
        <rect data-fill="solid" x="2.5" y="3.5" width="3.5" height="17" rx="1.75" />
        <g data-part="rod">
          <rect data-fill="solid" x="18" y="3.5" width="3.5" height="17" rx="1.75" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
