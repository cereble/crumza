import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Cloud rain. */
export function CloudRainIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cloud-rain">
      <path
        data-part="cloud"
        data-fill="solid"
        d="M7.37 12.79C4.34 12.79 2.9 11.56 2.9 9.24C2.9 6.99 4.37 5.65 6.7 5.65C7.63 5.65 7.67 5.82 8.12 5.08C9.04 3.57 10.55 2.87 12.75 2.87C15.43 2.87 17.17 4.03 17.77 6.15C17.88 6.54 18.05 6.66 18.44 6.72C20.08 6.99 21.1 7.94 21.1 9.74C21.1 11.8 19.75 12.79 16.96 12.79Z"
      />
      <path data-part="drizzle" data-fill="ink" pathLength="1" d="M7.52 16.32Q6.93 18.15 5.69 19.68" />
      <path data-part="shower" data-fill="ink" pathLength="1" d="M13.17 16.15Q12.15 19.13 10.38 21.29" />
      <path data-part="rain" data-fill="ink" pathLength="1" d="M18.82 16.32Q18.23 18.15 16.99 19.68" />
      <path
        data-part="gust"
        data-fill="ink"
        pathLength="1"
        opacity="0"
        d="M21.44 15.83C16.5 15.83 14.67 15.42 9.09 15.42C5.62 15.42 4 16.55 4 18.44C4 20.41 5.26 21.42 7.46 21.42C9.42 21.42 10.36 20.57 10.36 19.49"
      />
      <path data-part="wake" data-fill="ink" pathLength="1" opacity="0" d="M20.91 20.11Q17.69 20.11 14.42 19.62" />
    </AnimatedIcon>
  );
}

/** Raindrop. */
export function CloudRainIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cloud-rain-2">
      <path
        data-part="cloud"
        data-fill="solid"
        d="M6.98 10.7C4.31 10.7 2.94 9.61 2.94 7.71C2.94 5.9 4.39 4.74 6.29 4.74C6.79 4.74 7.11 4.8 7.48 4.88C8.47 3.27 9.76 2.64 11.68 2.64C14.1 2.64 15.63 3.89 16.28 5.43C16.72 5.3 17.05 5.23 17.66 5.23C19.76 5.23 21.06 6.32 21.06 7.97C21.06 9.81 19.85 10.7 17.36 10.7Z"
      />
      <path
        data-part="drop"
        data-fill="solid"
        pathLength="1"
        d="M12 13.65C12.4 13.65 12.61 13.95 13.33 14.91C14.29 16.19 14.87 17.09 14.87 18.08C14.87 19.86 13.76 20.89 12 20.89C10.24 20.89 9.13 19.86 9.13 18.08C9.13 17.09 9.71 16.19 10.67 14.91C11.39 13.95 11.6 13.65 12 13.65Z"
      />
      <path data-part="left" pathLength="1" d="M5.72 14.05V16.51" />
      <path data-part="right" pathLength="1" d="M18.28 14.05V16.51" />
      <g data-part="ripple" opacity="0">
        <path pathLength="1" d="M8.58 21.67C5.62 21.58 3.98 20.87 4.23 19.64" />
        <path pathLength="1" d="M15.42 21.67C18.38 21.58 20.02 20.87 19.77 19.64" />
      </g>
    </AnimatedIcon>
  );
}

/** Showers. */
export function CloudRainIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cloud-rain-3">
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
