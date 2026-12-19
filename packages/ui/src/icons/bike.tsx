import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Bike. */
export function BikeIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="bike">
      <g data-part="rear">
        <path data-fill="ink" d="M6.012 19.613A3.18 3.18 0 1 0 2.872 17.943" />
        <path data-fill="ink" opacity="0.54" d="M6.012 19.613A3.18 3.18 0 0 1 2.872 17.943" />
      </g>
      <g data-part="front">
        <path data-fill="ink" d="M21.431 15.789A3.18 3.18 0 1 0 20.098 19.086" />
        <path data-fill="ink" opacity="0.54" d="M21.431 15.789A3.18 3.18 0 0 1 20.098 19.086" />
      </g>
      <g data-part="bike">
        <path d="M5.68 16.45 8.71 9.67M7.32 6.49 11.15 15.25Q12 17.17 12.84 15.25L15.386 9.52H8.66M5.92 6.49H9.03M18.32 16.45 14.48 7.38Q13.993 6.23 15.34 6.23H17.76" />
      </g>
      <path data-part="bump" opacity="0" d="M9.12 21.58C10.51 21.58 10.37 20.28 12 20.28S13.49 21.58 14.88 21.58" />
    </AnimatedIcon>
  );
}

/** Cyclist. */
export function BikeIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="bike-2">
      <g data-part="ride">
        <g data-part="rear">
          <path data-fill="ink" d="M2.648 17.249A2.88 2.88 0 1 0 5.099 14.798" />
          <path data-fill="ink" opacity="0.42" d="M2.648 17.249A2.88 2.88 0 0 1 5.099 14.798" />
        </g>
        <g data-part="front">
          <path data-fill="ink" d="M15.934 16.343A2.88 2.88 0 1 0 19.05 14.823" />
          <path data-fill="ink" opacity="0.42" d="M15.934 16.343A2.88 2.88 0 0 1 19.05 14.823" />
        </g>
        <g data-part="rider">
          <path
            data-fill="ink"
            d="M9.08 10.33L11.62 7.86Q12.42 7.07 13.18 7.79L15.21 9.64C16.12 10.47 16.91 10.4 18.46 10.4"
          />
          <circle data-part="head" cx="15.69" cy="4.51" r="2.02" fill="currentColor" stroke="none" />
          <g data-part="thigh">
            <path data-fill="ink" d="M9.08 10.33C9.92 11.19 11.27 12.35 11.77 13.44" />
            <path data-part="shin" data-fill="ink" d="M11.77 13.44Q11.98 14.91 12 16.77" />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Wheel. */
export function BikeIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="bike-3">
      <g data-part="frame">
        <path d="M4.48 16.65C4.04 9.55 7.44 5.08 14.7 5.08M8.08 3.49Q9.19 3.23 10.46 3.28M8.9 3.343 9.76 5.97" />
        <path d="M14.7 7.79V5.08C14.7 3.54 15.11 3.08 16.44 3.08H17.52" />
        <circle data-fill="solid" cx="4.48" cy="18.59" r="1.94" />
        <circle data-fill="solid" cx="14.7" cy="14.16" r="6.37" />
      </g>
      <g data-part="spokes">
        <path
          data-fill="cutout"
          d="M14.7 14.16Q15.177 12.094 16.160 10.880M14.7 14.16Q16.250 15.606 16.810 17.064M14.7 14.16Q12.673 14.780 11.130 14.535"
        />
      </g>
    </AnimatedIcon>
  );
}
