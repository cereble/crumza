import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Desk. */
export function DeskIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="desk">
      <path data-fill="ink" d="M2.75 12.91H21.25M3.43 9.34H6.19M3.43 5.82H5.36" />
      <path data-fill="ink" d="M3.74 12.91V21.76M20.26 12.91V21.76" />
      <path d="M10.8 12.91V15.95" />
      <g data-part="drawer">
        <path data-fill="surface" d="M10.8 12.91H20.26V17.97H13.12C11.39 17.97 10.8 17.45 10.8 15.95Z" />
        <path data-fill="cutout" d="M14.79 15.61H16.26" />
      </g>
      <path data-part="arm" d="M19.29 12.91V8.77C19.29 6.81 18.33 5.66 16.19 5.54" />
      <path
        data-part="lamp"
        data-fill="solid"
        d="M11 6.5L12.5 4.75C13.25 3.85 13.6 3.75 14.75 4.25C15.9 4.75 16.18 5 16 6.25L15.75 8.5Q15.75 9 15 8.75L11.25 7.25Q10.5 7 11 6.5Z"
      />
    </AnimatedIcon>
  );
}
