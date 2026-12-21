import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Showers. */
export function ShowersIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="showers">
      <path
        data-part="cloud"
        data-fill="solid"
        d="M7.92 9.06C5.36 9.06 4.36 8.22 4.36 6.65C4.36 5.26 5.27 4.45 6.83 4.38C7.4 4.36 7.56 4.34 7.98 3.94C8.97 2.98 10.05 2.63 11.49 2.63C13.29 2.63 14.23 2.99 15.34 4.18C15.67 4.54 15.77 4.44 16.59 4.44C18.58 4.44 19.64 5.21 19.64 6.78C19.64 8.32 18.61 9.06 16.48 9.06Z"
      />
      <path data-part="left" data-fill="ink" pathLength="1" d="M6.34 12.38V13.88" />
      <path data-part="middle" data-fill="ink" pathLength="1" d="M12 12.38V15.14" />
      <path data-part="right" data-fill="ink" pathLength="1" d="M17.66 12.38V13.88" />
      <path
        data-part="wave"
        pathLength="1"
        d="M2.83 17.91C4.14 17.91 4.59 17.08 6.34 17.08C8.61 17.08 9.69 18.55 12 18.55C14.31 18.55 15.39 17.08 17.66 17.08C19.41 17.08 19.86 17.91 21.17 17.91"
      />
      <path
        data-part="swell"
        pathLength="1"
        d="M4.52 20.93C5.17 20.73 5.65 20.65 6.53 20.65C8.67 20.65 9.69 21.83 12 21.83C14.31 21.83 15.33 20.65 17.47 20.65C18.35 20.65 18.83 20.73 19.48 20.93"
      />
    </AnimatedIcon>
  );
}
