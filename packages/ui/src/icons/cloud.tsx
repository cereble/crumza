import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Cloud. */
export function CloudIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cloud">
      <g data-part="cloud">
        <path
          data-fill="solid"
          d="M7.71 18.1C4.31 18.1 2.69 16.84 2.69 14.2C2.69 12.23 3.39 11.27 5.09 10.76C5.89 10.52 6.15 10.21 6.35 9.41C6.96 6.97 8.52 5.86 11.49 5.86C14.18 5.86 15.55 6.75 16.3 8.75C16.6 9.55 16.9 9.8 17.76 9.93C20.34 10.32 21.31 11.54 21.31 13.84C21.31 16.77 19.68 18.1 16.11 18.1Z"
        />
        <path data-fill="cutout" d="M9.14 12.38C9.29 10.57 10.19 9.6 12.05 9.6" />
      </g>
      <path data-part="first" data-fill="ink" opacity="0" d="M6.37 19.65L5.6 21.37" />
      <path data-part="first-splash" opacity="0" d="M3.14 21.5L2.14 20.81M8.06 21.5L9.06 20.81" />
      <path data-part="middle" data-fill="ink" opacity="0" d="M12.67 19.65L11.9 21.37" />
      <path data-part="middle-splash" opacity="0" d="M9.44 21.5L8.44 20.81M14.36 21.5L15.36 20.81" />
      <path data-part="last" data-fill="ink" opacity="0" d="M18.97 19.65L18.2 21.37" />
      <path data-part="last-splash" opacity="0" d="M15.74 21.5L14.74 20.81M20.66 21.5L21.66 20.81" />
    </AnimatedIcon>
  );
}
