import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Layered sandwich. */
export function LayeredSandwichIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="layered-sandwich">
      <g data-part="toast">
        <path data-part="pick" data-fill="always" d="M7.31 7.55L8.47 3.49L12.66 4.42L8.073 4.88Z" />
        <path
          data-fill="solid"
          d="M5.13 12.38C2.91 12.38 2.08 11.53 3.34 9.81C4.45 8.3 5.6 7.96 7.85 7.96H16.15C18.4 7.96 19.55 8.3 20.66 9.81C21.92 11.53 21.09 12.38 18.87 12.38Z"
        />
      </g>
      <path
        data-part="cheese"
        data-fill="always"
        opacity="0"
        d="M13.97 12.83L19.26 11.27L18.66 13.21Q18.49 13.7 17.71 13.59Z"
      />
      <path
        data-part="leaf"
        d="M3.39 16.35C4.97 15.01 6.44 15.12 8.1 16.32C9.67 17.47 10.82 17.44 12.49 16.22C13.77 15.13 15.38 15.38 16.91 16.28C18.37 17.18 19.28 17.22 20.69 15.91"
      />
      <path data-part="base" d="M3 19.46C3.85 20.93 4.75 21.12 7.16 21.12H16.84C19.25 21.12 20.15 20.93 21 19.46" />
    </AnimatedIcon>
  );
}
