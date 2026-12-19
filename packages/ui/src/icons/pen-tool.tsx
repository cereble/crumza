import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Pen tool. */
export function PenToolIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="pen-tool">
      <path data-part="segment" opacity="0" strokeLinecap="butt" d="M3.08 5.5V18.05" />
      <path
        data-part="anchor"
        opacity="0"
        data-fill="solid"
        d="M3.53 2.08H4.07Q5.52 2.08 5.52 3.53V4.07Q5.52 5.52 4.07 5.52H3.53Q2.08 5.52 2.08 4.07V3.53Q2.08 2.08 3.53 2.08Z"
      />
      <g data-part="point">
        <path
          data-fill="solid"
          d="M3.8 3.8C7.57 4.47 10.81 4.8 14.09 5.49C15.89 5.86 16.6 6.62 17.14 8.49L17.83 10.86L19.05 12.08C20.68 13.71 20.68 14.63 19.05 16.26L16.26 19.05C14.63 20.68 13.71 20.68 12.08 19.05L10.86 17.83L8.49 17.14C6.62 16.6 5.86 15.89 5.49 14.09C4.8 10.81 4.47 7.57 3.8 3.8Z"
        />
        <path d="M10.86 17.83L17.83 10.86" />
        <path data-fill="cutout" stroke="none" d="M9.15 19.54L19.54 9.15" />
        <path d="M3.8 3.8L5.16 5.16" />
        <path data-fill="cutout" d="M5.16 5.16L8.57 8.57" />
        <circle data-fill="hole" cx="10" cy="10" r="2.02" />
      </g>
    </AnimatedIcon>
  );
}

/** Bézier handle. */
export function PenToolIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="pen-tool-3">
      <path data-part="curve" d="M3.76 13.4C5.86 16.8 6.98 18.86 10.3 18.86H10.67" />
      <path data-part="tangent" strokeLinecap="butt" d="M10.3 18.86H16.88" />
      <path
        data-part="anchor"
        data-fill="solid"
        d="M18.7 16.55H19.66C20.96 16.55 21.49 17.08 21.49 18.38V19.34C21.49 20.64 20.96 21.17 19.66 21.17H18.7C17.4 21.17 16.87 20.64 16.87 19.34V18.38C16.87 17.08 17.4 16.55 18.7 16.55Z"
      />
      <g data-part="handle" opacity="0">
        <path d="M8.76 13.4L5.61 8.3" />
        <circle data-fill="solid" cx="4.35" cy="6.26" r="2.12" />
      </g>
      <g data-part="nib">
        <path
          data-fill="solid"
          d="M3.76 13.4L5.17 7.26C5.35 6.48 5.78 6.02 6.55 5.73L9.38 4.63L10.67 3.34C11.68 2.33 12.46 2.33 13.47 3.34L13.82 3.69C14.83 4.7 14.83 5.48 13.82 6.49L12.53 7.78L11.43 10.61C11.14 11.38 10.68 11.81 9.9 11.99Z"
        />
        <path d="M9.38 4.63L12.53 7.78" />
        <path data-fill="hole" stroke="none" d="M7.3 3.75L13.41 9.86L14.61 8.66L8.5 2.55Z" />
        <path d="M3.76 13.4L6.35 10.81" />
        <path data-fill="cutout" d="M6.35 10.81L8.37 8.79" />
      </g>
    </AnimatedIcon>
  );
}
