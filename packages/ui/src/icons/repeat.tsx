import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Repeat. */
export function RepeatIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="repeat">
      <g data-part="top">
        <path data-fill="ink" d="M3.47 11.09C3.47 7.854 5.239 6.44 9.29 6.44H14.77" />
        <g data-part="end">
          <path
            data-fill="ink"
            d="M15.63 2.88C16.744 3.806 17.405 4.346 18.61 5.52C19.277 6.17 19.277 6.71 18.61 7.36C17.405 8.534 16.744 9.074 15.63 10"
          />
          <path data-fill="ink" d="M18.8 6.44H12.54" />
          <path
            data-fill="always"
            stroke="none"
            d="M16.73 4.8C17.24 5.31 17.18 5.59 16.63 5.59L16.63 7.29C17.18 7.29 17.24 7.57 16.73 8.08L18.97 6.44Z"
          />
          <path
            data-fill="solid"
            stroke="none"
            d="M15.63 2.88C16.744 3.806 17.405 4.346 18.61 5.52C19.277 6.17 19.277 6.71 18.61 7.36C17.405 8.534 16.744 9.074 15.63 10L14.405 10C14.405 9.34 15.11 8.48 15.11 8.17Q15.11 7.665 14.31 7.665L14.31 5.215Q15.11 5.215 15.11 4.71C15.11 4.4 14.405 3.54 14.405 2.88Z"
          />
        </g>
      </g>
      <g data-part="lower">
        <path data-fill="ink" d="M20.53 12.91C20.53 16.146 18.761 17.56 14.71 17.56H9.23" />
        <g data-part="start">
          <path
            data-fill="ink"
            d="M8.37 21.12C7.256 20.194 6.595 19.654 5.39 18.48C4.723 17.83 4.723 17.29 5.39 16.64C6.595 15.466 7.256 14.926 8.37 14"
          />
          <path data-fill="ink" d="M5.2 17.56H11.46" />
          <path
            data-fill="always"
            stroke="none"
            d="M7.27 19.2C6.76 18.69 6.82 18.41 7.37 18.41L7.37 16.71C6.82 16.71 6.76 16.43 7.27 15.92L5.03 17.56Z"
          />
          <path
            data-fill="solid"
            stroke="none"
            d="M8.37 21.12C7.256 20.194 6.595 19.654 5.39 18.48C4.723 17.83 4.723 17.29 5.39 16.64C6.595 15.466 7.256 14.926 8.37 14L9.595 14C9.595 14.66 8.89 15.52 8.89 15.83Q8.89 16.335 9.69 16.335L9.69 18.785Q8.89 18.785 8.89 19.29C8.89 19.6 9.595 20.46 9.595 21.12Z"
          />
        </g>
      </g>
    </AnimatedIcon>
  );
}
