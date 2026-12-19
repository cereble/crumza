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

/** Partly cloudy. */
export function CloudIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cloud-2">
      <g data-part="daylight">
        <circle data-fill="solid" cx="9.36" cy="9.52" r="3.42" />
        <path d="M3.586 11.912L2.597 12.321M3.586 7.128L2.597 6.719M6.968 3.746L6.559 2.757M11.752 3.746L12.161 2.757" />
      </g>
      <g data-part="bank">
        <path
          data-fill="paper"
          stroke="none"
          d="M4.01 14.08Q4.57 13.14 5.36 12.56Q6.21 11.81 7.44 11.49Q7.89 11.38 8.1 11C9.22 8.6 10.81 7.68 14.23 7.68C17.36 7.68 19.62 9.45 20.3 12.11Q20.42 12.5 20.88 12.8Q21.65 13.29 22.13 14.07L19.09 16.77H7.13Z"
        />
        <path
          data-fill="surface"
          d="M10.05 20.65C7.09 20.65 5.44 19.45 5.44 17.18C5.44 15.05 6.37 13.89 8.23 13.46C9.38 13.2 9.6 13.02 9.94 12.08C10.56 10.39 11.92 9.78 14.23 9.78C16.56 9.78 17.95 10.87 18.39 12.93C18.57 13.76 18.84 14.02 19.55 14.35C20.66 14.87 21.24 15.72 21.24 17.26C21.24 19.55 19.85 20.65 17.1 20.65Z"
        />
      </g>
    </AnimatedIcon>
  );
}

/** Clouds. */
export function CloudIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cloud-3">
      <g data-part="high">
        <g data-part="lift">
          <path
            data-fill="solid"
            d="M14.86 8.91C13.07 8.91 12.02 8.26 12.02 6.93C12.02 5.61 12.88 4.77 14.39 4.89C14.82 3.41 15.8 2.69 17.17 2.69C18.81 2.69 19.87 3.91 19.89 5.49C20.92 5.82 21.51 6.37 21.51 7.24C21.51 8.38 20.67 8.91 18.49 8.91Z"
          />
        </g>
      </g>
      <g data-part="low">
        <g data-part="dip">
          <path
            data-fill="solid"
            d="M6.97 20.61C4.1 20.61 2.48 19.36 2.48 17.2C2.48 15.58 3.49 14.43 5.06 14.19C5.29 11.95 6.7 10.7 8.88 10.7C11.01 10.7 12.41 11.78 12.98 13.61C15.53 13.58 16.99 14.97 16.99 17.1C16.99 19.34 15.4 20.61 12.48 20.61Z"
          />
        </g>
      </g>
    </AnimatedIcon>
  );
}
