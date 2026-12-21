import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Car. */
export function CarIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="car">
      <path
        data-part="left"
        data-fill="always"
        stroke="none"
        d="M4.41 13.88H7.77V19.02C7.77 20.44 7.37 20.88 6.09 20.88S4.41 20.44 4.41 19.02Z"
      />
      <path
        data-part="right"
        data-fill="always"
        stroke="none"
        d="M16.23 13.88H19.59V19.02C19.59 20.44 19.19 20.88 17.91 20.88S16.23 20.44 16.23 19.02Z"
      />
      <g data-part="body">
        <path d="M4.02 10.84L5.69 6.55C6.42 4.67 7.43 4.16 10.87 4.16H13.13C16.57 4.16 17.58 4.67 18.31 6.55L19.98 10.84" />
        <path
          data-fill="surface"
          d="M2.98 13.57C2.98 10.93 4.12 9.86 6.32 9.99C10.15 10.22 13.85 10.22 17.68 9.99C19.88 9.86 21.02 10.93 21.02 13.57C21.02 15.87 20.14 16.75 17.67 16.89C13.87 17.1 10.13 17.1 6.33 16.89C3.86 16.75 2.98 15.87 2.98 13.57Z"
        />
      </g>
      <path data-part="lights" data-fill="cutout" d="M6.16 13.38L8.83 13.67M17.84 13.38L15.17 13.67" />
    </AnimatedIcon>
  );
}
