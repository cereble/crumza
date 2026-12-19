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

/** Seedling. */
export function LeafIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="leaf-2">
      <path data-fill="ink" d="M4.35 21.34C8.27 18.71 15.73 18.71 19.65 21.34" />
      <g data-part="stem">
        <path d="M12 19.37V16.95" />
        <g data-part="shoot">
          <path d="M12 17.44V14.95C12 13.07 13.07 11.39 13.91 10.24M12 14.95Q11.11 13.94 9.6 13.62" />
          <path
            data-part="left"
            data-fill="solid"
            d="M9.6 13.62C5.73 14.2 3.16 12.09 3.11 7.62Q3.1 6.66 4.02 7.03C5.22 7.52 6.37 7.53 7.56 8.12C9.06 8.92 9.61 10.36 9.6 13.62Z"
          />
          <path
            data-part="right"
            data-fill="solid"
            d="M13.91 10.24C13.27 6.47 14.74 4.42 17.69 3.83C18.82 3.6 19.44 3.5 19.99 3.22Q20.86 2.77 20.85 3.85C20.81 8.33 18.76 10.71 13.91 10.24Z"
          />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Maple leaf. */
export function LeafIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="leaf-3">
      <g data-part="drift">
        <g data-part="blade">
          <path data-part="stem" d="M12 18Q11.99 20.24 10.75 21.48" />
          <path
            data-fill="solid"
            d="M12 18C9.21 17.61 6.38 16.93 3.82 14.92Q2.96 14.25 3.96 13.83L4.33 13.67Q5.1 13.31 4.59 12.49Q3.86 11.31 3.32 9.94Q2.92 8.95 3.95 9.2L6.16 9.73Q6.93 9.9 6.77 9.06L6.22 6.23Q6.03 5.26 6.92 5.68L8.68 6.49Q9.51 6.88 9.84 6.05Q10.51 4.31 11.53 2.89Q12 2.23 12.47 2.89Q13.49 4.31 14.16 6.05Q14.49 6.88 15.32 6.49L17.08 5.68Q17.97 5.26 17.78 6.23L17.23 9.06Q17.07 9.9 17.84 9.73L20.05 9.2Q21.08 8.95 20.68 9.94Q20.14 11.31 19.41 12.49Q18.9 13.31 19.67 13.67L20.04 13.83Q21.04 14.25 20.18 14.92C17.62 16.93 14.79 17.61 12 18Z"
          />
          <path d="M12 18V16.11" />
          <path data-fill="cutout" d="M12 16.11V8.33M8.52 12.06Q10.34 12.59 12 14.08Q13.66 12.59 15.48 12.06" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
