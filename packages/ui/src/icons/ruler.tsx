import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Ruler. */
export function RulerIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="ruler">
      <g data-part="straightedge">
        <path
          data-fill="solid"
          d="M4.28 13.68L13.68 4.28C15.29 2.67 16.4 2.67 18.01 4.28L19.72 5.99C21.33 7.6 21.33 8.71 19.72 10.32L10.32 19.72C8.71 21.33 7.6 21.33 5.99 19.72L4.28 18.01C2.67 16.4 2.67 15.29 4.28 13.68Z"
        />
        <path
          data-fill="cutout"
          d="M4.54 13.42L7.12 16M6.76 11.2L8.09 12.53M8.98 8.98L11.56 11.56M11.2 6.76L12.53 8.09M13.42 4.54L16 7.12"
        />
        <path
          data-fill="cutout"
          stroke="none"
          strokeLinecap="butt"
          d="M3.82 12.7L4.58 13.46M6.04 10.48L6.8 11.24M8.26 8.26L9.02 9.02M10.48 6.04L11.24 6.8M12.7 3.82L13.46 4.58"
        />
      </g>
      <path
        data-part="cursor"
        opacity="0"
        data-fill="always"
        fill="currentColor"
        stroke="none"
        d="M10.62 4.18H13.38C14.81 4.18 15.21 4.78 14.44 5.87L12.97 7.98C12.35 8.85 11.65 8.85 11.03 7.98L9.56 5.87C8.79 4.78 9.19 4.18 10.62 4.18Z"
      />
    </AnimatedIcon>
  );
}

/** Measure. */
export function RulerIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="ruler-2">
      <g data-part="measure">
        <path data-fill="ink" d="M6.41 6.06H17.59" />
        <g data-part="start">
          <path data-fill="ink" d="M5.72 3.94V8.79" />
        </g>
        <g data-part="end">
          <path data-fill="ink" d="M18.28 3.94V8.79" />
        </g>
      </g>
      <g data-part="ruler">
        <path
          data-fill="solid"
          d="M5.72 12.9H18.28C20.57 12.9 21.31 13.64 21.31 15.93V17.82C21.31 20.11 20.57 20.85 18.28 20.85H5.72C3.43 20.85 2.69 20.11 2.69 17.82V15.93C2.69 13.64 3.43 12.9 5.72 12.9Z"
        />
        <path
          data-fill="cutout"
          d="M5.72 13.84V17.22M8.86 13.84V15.13M12 13.84V17.22M15.14 13.84V15.13M18.28 13.84V17.22"
        />
      </g>
    </AnimatedIcon>
  );
}

/** Set square. */
export function RulerIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="ruler-3">
      <g data-part="square">
        <path
          data-fill="solid"
          d="M3.23 5.76C3.23 3.37 4.17 2.98 5.86 4.67L19.33 18.14C21.02 19.83 20.63 20.77 18.24 20.77H6.43C4.06 20.77 3.23 19.94 3.23 17.57Z"
        />
        <path
          data-fill="hole"
          d="M6.56 11.9Q6.56 9.95 7.94 11.33L12.67 16.06Q14.05 17.44 12.1 17.44H8.03Q6.56 17.44 6.56 15.97Z"
        />
      </g>
      <g data-part="pencil">
        <path
          data-fill="solid"
          d="M14.95 9.05L15.34 6.93Q15.48 6.27 15.96 5.79L18.32 3.43C19.15 2.6 19.57 2.57 20.5 3.5S21.4 4.85 20.57 5.68L18.21 8.04Q17.73 8.52 17.07 8.66Z"
        />
      </g>
    </AnimatedIcon>
  );
}
