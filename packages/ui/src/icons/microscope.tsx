import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Microscope. */
export function MicroscopeIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="microscope">
      <path
        data-fill="ink"
        d="M3.58 21.19H20.2M14.1 21.19C17.4 20.42 19.9 18.58 19.9 15.75C19.9 12.68 17.92 10.82 15.52 10.13M8.3 17.52V20.76"
      />
      <path data-part="slide" data-fill="ink" d="M4.45 17.09H12.23" />
      <g data-part="tube">
        <path data-fill="ink" d="M11.85 3.4L13.21 4.13M12.53 3.76L11.76 5.2M8.94 10.5L8.12 12.02" />
        <path
          data-fill="surface"
          d="M11.96 4.83C13.8 5.82 13.98 6.38 13 8.21L12.13 9.85C11.15 11.68 10.58 11.85 8.74 10.87C6.9 9.88 6.72 9.32 7.7 7.49L8.57 5.85C9.55 4.02 10.12 3.85 11.96 4.83Z"
        />
      </g>
      <circle data-fill="always" cx="15.52" cy="10.13" r="2.29" />
      <path
        data-part="dial"
        data-fill="paper"
        stroke="none"
        d="M14.32 10.57L15.22 8.89A.85 .85 0 0 1 16.72 9.69L15.82 11.37A.85 .85 0 0 1 14.32 10.57Z"
      />
    </AnimatedIcon>
  );
}
