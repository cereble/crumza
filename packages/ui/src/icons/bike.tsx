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
