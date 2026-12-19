import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Cube. */
export function CubeIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cube">
      <g data-part="lid">
        <path
          data-fill="cutout"
          d="M5.46 7.55L10.28 4.84C11.5 4.16 12.5 4.16 13.72 4.84L18.54 7.55Q19.44 8.05 19.44 8.24Q19.44 8.43 18.54 8.93L13.18 11.94Q12 12.6 10.82 11.94L5.46 8.93Q4.56 8.43 4.56 8.24Q4.56 8.05 5.46 7.55Z"
        />
        <path
          data-fill="solid"
          stroke="none"
          d="M5.2 6.69L9.98 4.05C11.4 3.27 12.6 3.27 14.02 4.05L18.8 6.69C19.46 7.05 19.46 7.44 18.8 7.81L12.97 11.08Q12 11.62 11.03 11.08L5.2 7.81C4.54 7.44 4.54 7.05 5.2 6.69Z"
        />
      </g>
      <g data-part="west">
        <path
          data-fill="cutout"
          d="M4.56 8.52V13.99C4.56 15.66 4.95 16.43 6.43 17.26L10.28 19.42Q11.14 19.91 12 19.91V13.71C12 12.76 11.73 12.45 10.82 11.94L5.46 8.93Q4.56 8.43 4.56 8.52Z"
        />
        <path
          data-fill="solid"
          stroke="none"
          d="M3.71 9.95V13.99C3.71 16 4.23 17.01 6 18L10.1 20.32C10.8 20.71 11.15 20.53 11.15 19.75V13.7C11.15 13.12 11 12.99 10.39 12.65L4.76 9.49C4.07 9.1 3.71 9.25 3.71 9.95Z"
        />
      </g>
      <g data-part="east">
        <path
          data-fill="cutout"
          d="M19.44 8.52V13.99C19.44 15.66 19.05 16.43 17.57 17.26L13.72 19.42Q12.86 19.91 12 19.91V13.71C12 12.76 12.27 12.45 13.18 11.94L18.54 8.93Q19.44 8.43 19.44 8.52Z"
        />
        <path
          data-fill="solid"
          stroke="none"
          d="M20.29 9.95V13.99C20.29 16 19.77 17.01 18 18L13.9 20.32C13.2 20.71 12.85 20.53 12.85 19.75V13.7C12.85 13.12 13 12.99 13.61 12.65L19.24 9.49C19.93 9.1 20.29 9.25 20.29 9.95Z"
        />
      </g>
    </AnimatedIcon>
  );
}
