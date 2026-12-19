import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Pen. */
export function PenIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="pen">
      <path data-part="tail" opacity="0" d="M4.1 21.67H7.85" />
      <path data-part="trail" opacity="0" d="M4.1 21.67H7.85" />
      <path data-part="middle" opacity="0" d="M4.1 21.67H7.85" />
      <path data-part="finish" opacity="0" d="M4.1 21.67H7.85" />
      <g data-part="nib">
        <path
          data-fill="solid"
          d="M4.64 19.36C4.23 18.95 4.54 13.39 5.3 10.78Q5.71 9.16 7.46 8.77L9.62 8.29Q10.44 8.09 11.12 7.41L12.66 5.87C14.61 3.92 15.6 3.92 17.84 6.16C20.08 8.4 20.08 9.39 18.13 11.34L16.59 12.88Q15.91 13.56 15.71 14.38L15.23 16.54Q14.84 18.29 13.22 18.7C10.61 19.46 5.05 19.77 4.64 19.36Z"
        />
        <path data-fill="cutout" d="M10.95 7.57L16.43 13.05M5.88 18.12L8.97 15.03" />
        <path data-fill="cutout" strokeLinecap="butt" stroke="none" d="M10.13 6.75L10.98 7.6M17.25 13.87L16.4 13.02" />
        <circle data-fill="hole" fill="currentColor" stroke="none" cx="9.57" cy="14.43" r="1.48" />
      </g>
    </AnimatedIcon>
  );
}
