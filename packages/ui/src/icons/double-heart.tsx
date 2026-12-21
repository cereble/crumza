import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Double heart. */
export function DoubleHeartIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="double-heart">
      <g data-part="exchange">
        <g data-part="lead">
          <path
            data-fill="solid"
            d="M8.48 19.99C7.62 19.99 5.8 18.2 4.7 16.69C3.77 15.4 3.44 14.3 3.44 13.17C3.44 11.73 4.44 10.81 5.64 10.81C6.92 10.81 7.47 11.36 8.1 12.42Q8.48 13.06 8.86 12.42C9.49 11.36 10.04 10.81 11.32 10.81C12.52 10.81 13.52 11.73 13.52 13.17C13.52 14.3 13.19 15.4 12.26 16.69C11.16 18.2 9.34 19.99 8.48 19.99Z"
          />
        </g>
        <g data-part="follow">
          <path
            data-fill="solid"
            d="M16.83 10.41C16.27 10.41 15.06 9.21 14.34 8.19C13.73 7.33 13.51 6.59 13.51 5.83C13.51 4.87 14.17 4.25 14.96 4.25C15.8 4.25 16.17 4.93 16.58 5.64Q16.83 6.07 17.08 5.64C17.49 4.93 17.86 4.25 18.7 4.25C19.49 4.25 20.15 4.87 20.15 5.83C20.15 6.59 19.93 7.33 19.32 8.19C18.6 9.21 17.39 10.41 16.83 10.41Z"
          />
        </g>
      </g>
    </AnimatedIcon>
  );
}
