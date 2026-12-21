import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Launch. */
export function LaunchIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="launch">
      <g data-part="platform">
        <path
          data-fill="ink"
          d="M3.09 21.15C3.68 21.69 4.47 21.83 5.75 21.83H18.25C19.53 21.83 20.32 21.69 20.91 21.15"
        />
      </g>
      <g data-part="craft">
        <path
          data-fill="solid"
          d="M10.74 3.61C11.6 2.91 12.4 2.91 13.26 3.61C15.49 5.43 16.52 7.73 16.52 10.22C16.52 10.7 16.69 10.93 17.11 11.15C19.38 12.32 20.75 14.49 20.75 17.22C20.75 17.9 20.24 18.2 19.61 17.94L16.43 16.65Q15.85 16.42 15.17 16.42H8.83Q8.15 16.42 7.57 16.65L4.39 17.94C3.76 18.2 3.25 17.9 3.25 17.22C3.25 14.49 4.62 12.32 6.89 11.15C7.31 10.93 7.48 10.7 7.48 10.22C7.48 7.73 8.51 5.43 10.74 3.61Z"
        />
        <path d="M7.48 10.22V14.45C7.48 15.83 8.03 16.42 9.44 16.42M16.52 10.22V14.45C16.52 15.83 15.97 16.42 14.56 16.42" />
        <circle data-fill="hole" cx="12" cy="10.12" r="1.77" />
        <g data-part="exhaust" opacity="0">
          <path
            data-fill="solid"
            d="M12 16.9C13.55 16.9 14.2 17.64 14.2 18.85C14.2 20.58 13.14 22.06 12 23.05C10.86 22.06 9.8 20.58 9.8 18.85C9.8 17.64 10.45 16.9 12 16.9Z"
          />
        </g>
      </g>
    </AnimatedIcon>
  );
}
