import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Plane. */
export function PlaneIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="plane">
      <g data-part="jet">
        <path
          data-fill="solid"
          d="M20.29 3.71C21.17 4.58 20.75 5.95 19.35 7.39L16.93 9.84C16.27 10.52 16.20 10.94 16.54 12.00L18.53 18.21C18.87 19.26 18.72 19.94 18.00 20.66C17.37 21.29 16.35 21.16 15.90 20.41L13.07 15.82C12.58 15.01 11.60 14.88 10.90 15.51L9.26 16.96C8.75 17.41 8.66 17.86 8.84 18.51L9.05 19.25C9.28 20.05 9.14 20.51 8.66 21.00C8.12 21.54 7.26 21.43 6.86 20.80L5.94 19.35C5.73 19.02 5.60 18.84 5.38 18.62C5.16 18.40 4.98 18.27 4.65 18.06L3.20 17.14C2.57 16.74 2.46 15.88 3.00 15.34C3.49 14.86 3.95 14.72 4.75 14.95L5.49 15.16C6.14 15.34 6.59 15.25 7.04 14.74L8.49 13.10C9.12 12.40 8.99 11.42 8.18 10.93L3.59 8.10C2.84 7.65 2.71 6.63 3.34 6.00C4.06 5.28 4.74 5.13 5.79 5.47L12.00 7.46C13.06 7.80 13.48 7.73 14.16 7.07L16.61 4.65C18.05 3.25 19.42 2.83 20.29 3.71Z"
        />
        <path data-fill="cutout" stroke="none" d="M17.11 5.78Q17.83 6.17 18.22 6.89" />
        <path data-part="left" opacity="0" pathLength="1" d="M3.08 11.09Q1.90 11.97 1.24 12.98" />
        <path data-part="right" opacity="0" pathLength="1" d="M12.91 20.92Q12.03 22.10 11.02 22.76" />
      </g>
    </AnimatedIcon>
  );
}

/** Takeoff. */
export function PlaneIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="plane-2">
      <path data-part="runway" pathLength="1" d="M3 20.65H21" />
      <path data-part="thrust" opacity="0" pathLength="1" d="M6.82 16.12Q4.64 16.94 2.32 17.02" />
      <g data-part="jet">
        <path
          data-fill="solid"
          d="M2.13 9.53C1.38 8.26 2.38 7.51 3.60 8.10L6.88 9.69C7.87 10.18 8.19 10.22 9.23 9.84L10.03 9.55C11.16 9.14 11.39 8.40 10.42 7.61L9.73 7.06C8.98 6.45 9.15 5.51 10.04 5.18C10.57 4.99 11.09 5.15 11.81 5.49L14.93 6.98C15.66 7.33 16.11 7.34 16.86 7.06L17.82 6.71C19.53 6.09 21.18 6.43 21.47 7.23C21.80 8.13 20.98 8.95 19.40 9.52L16.17 10.70C15.12 11.08 14.89 11.42 14.36 12.40L12.48 15.94C12.12 16.63 11.78 16.93 11.08 17.19C10.13 17.54 9.42 16.74 9.56 15.81L9.68 15.13C9.91 13.73 9.32 13.19 8.11 13.63L8.02 13.67C6.61 14.18 4.81 13.86 3.84 12.47L2.13 9.53Z"
        />
        <path data-fill="cutout" stroke="none" d="M16.89 8.67L18.62 8.04" />
      </g>
    </AnimatedIcon>
  );
}

/** Landing. */
export function PlaneIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="plane-3">
      <g data-part="ground" opacity="0">
        <path pathLength="1" d="M7.85 21.12H3.53" />
        <path pathLength="1" d="M16.15 21.12H20.47" />
      </g>
      <g data-part="aircraft">
        <path d="M12 9.2V3.15M9.14 5.9L11.34 6.33Q12 6.46 12.66 6.33L14.86 5.9" />
        <g data-part="left-wing">
          <path d="M2.12 10.9C2.44 11.41 2.95 11.66 4.41 11.91L8.96 12.69" />
          <circle data-fill="solid" cx="4.75" cy="14.06" r="1.5" />
        </g>
        <g data-part="right-wing">
          <path d="M21.88 10.9C21.56 11.41 21.05 11.66 19.59 11.91L15.04 12.69" />
          <circle data-fill="solid" cx="19.25" cy="14.06" r="1.5" />
        </g>
        <g data-part="gear">
          <path d="M12 15V18.04M10.65 19.68V19.35C10.65 18.58 11.19 18.04 12 18.04S13.35 18.58 13.35 19.35V19.68" />
        </g>
        <path
          data-fill="surface"
          d="M12 8.83C14.05 8.83 15.18 10.11 15.18 12.09C15.18 14.11 14.04 15.45 12 15.45C9.96 15.45 8.82 14.11 8.82 12.09C8.82 10.11 9.95 8.83 12 8.83Z"
        />
        <path data-fill="cutout" stroke="none" d="M10.79 11.75Q12 11.45 13.21 11.75" />
      </g>
    </AnimatedIcon>
  );
}
