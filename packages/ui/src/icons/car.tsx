import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Car, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function CarIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="car">
      <g data-part="puff">
        <circle cx="1" cy="16.5" r="1.1" />
        <circle cx="-1.5" cy="14.5" r="0.8" />
      </g>
      <g data-part="speed">
        <path d="M3 8.5h4M1.5 13.5h5" />
      </g>
      <g data-part="dust">
        <path d="M21.91 18.37L22.59 16.49" />
        <path d="M22.48 18.81L24.12 17.66" />
        <path d="M22.7 19.5L24.7 19.5" />
      </g>
      <g data-part="car">
        <g data-part="body">
          <path d="M5.5 11 6.9 7.3A2 2 0 0 1 8.8 6h3.9a2 2 0 0 1 1.5.7L17.5 11" />
          <path d="M11 6v5" />
          <path
            data-fill="solid"
            d="M5 17H3.5a1 1 0 0 1-1-1v-3a2 2 0 0 1 2-2H18a3.5 3.5 0 0 1 3.5 3.5V16a1 1 0 0 1-1 1H19"
          />
          <path d="M9 17h6" />
        </g>
        <circle data-fill="knockout" cx="7" cy="17" r="2" />
        <circle data-fill="knockout" cx="17" cy="17" r="2" />
      </g>
    </AnimatedIcon>
  );
}

/** Car 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function CarIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="car-2">
      <g data-part="leg-l">
        <path d="M6 17.5V20" />
      </g>
      <g data-part="leg-r">
        <path d="M18 17.5V20" />
      </g>
      <g data-part="tilt-l">
        <g data-part="tilt-r">
          <g data-part="body">
            <g data-part="beams">
              <path d="M4.4 12.6 1 11.6M4.8 15.6 1.6 17.6M19.6 12.6 23 11.6M19.2 15.6l3.2 2" />
            </g>
            <path d="M5.5 10 7 5.9A2 2 0 0 1 8.9 4.5h6.2A2 2 0 0 1 17 5.9l1.5 4.1" />
            <rect data-fill="solid" x="3" y="10" width="18" height="7.5" rx="2.5" />
            <path data-fill="cutout" d="M10.5 13.75h3" />
            <g data-part="lamp-l">
              <path data-fill="cutout" d="M6.8 13.75h.01" />
            </g>
            <g data-part="lamp-r">
              <path data-fill="cutout" d="M17.2 13.75h.01" />
            </g>
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}
