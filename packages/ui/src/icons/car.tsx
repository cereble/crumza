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

/** Taxi. */
export function CarIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="car-2">
      <g data-part="tyres">
        <path
          data-fill="always"
          stroke="none"
          d="M4.18 16.73H7.59V20.13C7.59 21.48 7.15 21.91 5.89 21.91C4.63 21.91 4.18 21.48 4.18 20.13ZM16.41 16.73H19.82V20.13C19.82 21.48 19.37 21.91 18.11 21.91C16.85 21.91 16.41 21.48 16.41 20.13Z"
        />
      </g>
      <g data-part="wiper">
        <path d="M12 13.6H7.31" />
      </g>
      <g data-part="coachwork">
        <path
          data-fill="solid"
          d="M8.57 6.15L9.09 4.23C9.43 2.99 9.74 2.77 11.08 2.77H12.92C14.26 2.77 14.57 2.99 14.91 4.23L15.43 6.15"
        />
        <path d="M4.19 13.07 5.56 9.13C6.25 7.15 6.76 6.15 8.57 6.15H15.43C17.24 6.15 17.75 7.15 18.44 9.13L19.81 13.07" />
        <path
          data-fill="surface"
          d="M7.48 12.14H16.52C20.08 12.14 21.12 12.98 21.12 15.55C21.12 18.12 19.96 18.92 16.52 18.92H7.48C4.04 18.92 2.88 18.12 2.88 15.55C2.88 12.98 3.92 12.14 7.48 12.14Z"
        />
        <path data-fill="cutout" d="M6.15 15.2l1.06.32M10.85 15.63h2.3M16.79 15.52l1.06-.32" />
      </g>
    </AnimatedIcon>
  );
}
