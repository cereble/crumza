import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Skull. */
export function SkullIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="skull">
      <path
        data-part="jaw"
        data-fill="ink"
        d="M6.31 12.22V16.93C6.31 19.65 7.71 20.5 10.5 20.5H13.5C16.29 20.5 17.69 19.65 17.69 16.93V12.22"
      />
      <g data-part="crown">
        <path
          data-fill="surface"
          d="M12 3.12C17.21 3.12 20.92 6.19 21.06 10.76C21.2 14 19.76 15.99 16.17 15.99H7.83C4.24 15.99 2.8 14 2.94 10.76C3.08 6.19 6.79 3.12 12 3.12Z"
        />
        <path d="M10.21 16V17.32M13.79 16V17.32" />
        <path
          data-fill="hole"
          fill="currentColor"
          stroke="none"
          d="M10.59 9.24C10.59 10.83 9.14 11.99 7.66 11.99C6.26 11.99 5.75 11.18 5.75 9.99C5.75 8.42 6.77 7.38 8.32 7.38C9.89 7.38 10.59 8.03 10.59 9.24ZM13.41 9.24C13.41 10.83 14.86 11.99 16.34 11.99C17.74 11.99 18.25 11.18 18.25 9.99C18.25 8.42 17.23 7.38 15.68 7.38C14.11 7.38 13.41 8.03 13.41 9.24Z"
        />
        <path
          data-fill="hole"
          fill="currentColor"
          stroke="none"
          d="M11.19 11.73Q12 10.37 12.81 11.73L13.33 12.74Q13.98 13.96 12.62 13.96H11.38Q10.02 13.96 10.67 12.74Z"
        />
      </g>
    </AnimatedIcon>
  );
}
