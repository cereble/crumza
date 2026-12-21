import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Map marker. */
export function MapMarkerIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="map-marker">
      <g data-part="chart">
        <path
          data-fill="solid"
          d="M2.75 9c0-2.6.86-3.48 3.24-4.38l2.18-.82C11.66 2.49 13.3 6 17.29 4.6l.76-.27c2.36-.85 3.2-.04 3.2 2.37V15c0 2.6-.86 3.48-3.24 4.38l-2.18.82C12.34 21.51 10.7 18 6.71 19.4l-.76.27c-2.36.85-3.2.04-3.2-2.37Z"
        />
        <path data-fill="cutout" data-part="start" d="M6.46 15.2v-.43" />
        <path data-fill="cutout" data-part="bend" d="M7.14 11.14c.85-1.08 2.18-1.4 3.14-.58" />
        <path data-fill="cutout" data-part="turn" d="M11.84 13.97c.62 1.27 2.21 1.83 3.51.78" />
        <g data-part="marker">
          <path data-fill="cutout" data-part="leading" d="M14.35 8.05l3.2 3.2" />
          <path data-fill="cutout" data-part="trailing" d="M14.35 11.25l3.2-3.2" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
