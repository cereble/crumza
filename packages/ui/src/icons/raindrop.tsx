import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Raindrop. */
export function RaindropIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="raindrop">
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
