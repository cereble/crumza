import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Coffee bean. */
export function CoffeeBeanIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="coffee-bean">
      <g data-part="seed">
        <g data-part="shoot" opacity="0">
          <path d="M8.8 8.8Q7.38 7.49 6.38 6.5" />
          <path
            stroke="none"
            fill="currentColor"
            d="M6.67 6.75C5.58 8.54 3.15 8.84 0.9 7.52C0.36 7.2 0.37 6.92 0.75 6.54C2.56 4.72 5.13 4.95 6.64 6.24Q6.89 6.4 6.67 6.75Z"
          />
          <path
            data-part="leaf"
            stroke="none"
            fill="currentColor"
            d="M6.15 6.68C4.18 5.53 3.62 2.91 4.58 0.75C4.8 0.24 5.13 0.2 5.54 0.52C7.48 1.95 7.57 4.8 6.86 6.55Q6.67 6.99 6.15 6.68Z"
          />
        </g>
        <path
          data-fill="surface"
          d="M5.81 19.04C3.01 16.23 3.86 11.36 7.57 7.57C8.87 6.24 9.41 5.42 10.54 4.72C13.27 3.02 15.9 2.67 18.19 4.96C20.99 7.77 20.14 12.64 16.43 16.43C15.13 17.76 14.59 18.58 13.46 19.28C10.73 20.98 8.1 21.33 5.81 19.04Z"
        />
        <path
          data-part="seam"
          data-fill="cutout"
          d="M7.62 16.1C10.36 15.95 11.91 14.67 12 12C12.09 9.33 13.64 8.05 16.38 7.9"
        />
      </g>
    </AnimatedIcon>
  );
}
