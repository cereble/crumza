import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Leaf. */
export function LeafIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="leaf">
      <g data-part="stem">
        <path d="M3.36 20.85Q4.64 19.23 6.23 17.72" />
        <g data-part="blade">
          <path
            data-fill="solid"
            d="M6.23 17.72C3.65 13.02 5.67 7.94 10.55 6.35C13.82 5.28 17.05 5.26 19.05 3.69Q20.2 2.79 20.21 4.34C20.33 11.62 19.28 17.32 13.94 18.83C11.21 19.6 8.47 19.22 6.23 17.72Z"
          />
          <path d="M6.23 17.72L8.38 15.69" />
          <path
            data-fill="cutout"
            d="M8.38 15.69C10.48 13.76 13.11 12.34 15.42 9.81M10.17 14.23Q10.02 12.25 10.42 10.84"
          />
        </g>
      </g>
      <path
        data-part="dew"
        data-fill="always"
        opacity="0"
        d="M4.14 5.65Q4.47 5.18 4.8 5.65C5.57 6.68 5.76 7.1 5.76 7.59C5.76 8.31 5.22 8.74 4.47 8.74S3.18 8.31 3.18 7.59C3.18 7.1 3.37 6.68 4.14 5.65Z"
      />
      <circle data-part="splash" opacity="0" data-fill="always" cx="5" cy="6" r="1.35" stroke="none" />
      <circle data-part="bead" opacity="0" data-fill="always" cx="5" cy="6" r="1.06" stroke="none" />
    </AnimatedIcon>
  );
}
