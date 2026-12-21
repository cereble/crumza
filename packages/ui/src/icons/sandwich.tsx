import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Sandwich. */
export function SandwichIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="sandwich">
      <g data-part="wedge">
        <path
          data-part="whole"
          data-fill="solid"
          d="M4.82 12.13C2.57 12.13 1.99 11.13 3.05 9.36L6.29 4.42C7.35 2.66 8.26 2.28 10 3.33L19.48 9.08C22.21 10.74 21.77 12.13 18.51 12.13Z"
        />
        <path
          data-part="bitten"
          opacity="0"
          data-fill="solid"
          d="M4.82 12.13C2.57 12.13 1.99 11.13 3.05 9.36L6.29 4.42C7.35 2.66 8.26 2.28 10 3.33L11.83 4.44C11.31 6.44 12.74 7.64 14.38 7.22C15 9.05 16.87 9.51 18.19 8.3L19.48 9.08C22.21 10.74 21.77 12.13 18.51 12.13Z"
        />
        <path data-fill="cutout" d="M7.28 8.42L8.68 6.53" />
        <path
          data-part="cheese"
          d="M2.91 15.74C4.77 14.42 6.05 14.73 7.38 15.93L8.56 16.98Q9.33 17.67 10.22 17.07L12.43 15.57C13.88 14.58 15.23 14.96 16.68 15.59C18.26 16.27 19.56 16.12 21.09 15.32"
        />
        <path d="M2.93 18.99C3.28 20.49 4.48 21.13 6.85 21.13H17.15C19.52 21.13 20.72 20.49 21.07 18.99" />
      </g>
      <path
        data-part="crumb"
        opacity="0"
        data-fill="always"
        d="M15.14 2.97Q15.02 2.51 15.47 2.56L16.45 2.69Q16.87 2.75 16.58 3.16L16.01 3.95Q15.65 4.45 15.47 3.9Z"
      />
      <path data-part="fleck" opacity="0" d="M20.14 5.46L20.89 4.88" />
    </AnimatedIcon>
  );
}
