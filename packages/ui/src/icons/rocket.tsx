import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Rocket. */
export function RocketIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="rocket">
      <g data-part="ship">
        <path
          data-fill="solid"
          d="M18.583 4.045C19.418 4.102 19.898 4.582 19.955 5.417C20.217 8.620 18.824 11.696 16.228 14.291C17.028 16.759 16.038 18.824 14.185 20.676C13.605 21.256 13.096 21.115 12.891 20.344L11.696 16.080C11.562 15.649 11.378 15.323 11.045 14.991L9.009 12.955C8.677 12.622 8.351 12.438 7.920 12.304L3.656 11.109C2.885 10.904 2.744 10.395 3.324 9.815C5.176 7.962 7.241 6.972 9.709 7.772C12.304 5.176 15.380 3.783 18.583 4.045Z"
        />
        <circle data-fill="hole" cx="14.510" cy="9.490" r="1.84" />
        <g data-part="jet">
          <path
            data-fill="solid"
            d="M7.849 16.151C8.733 17.035 8.648 18.081 7.878 18.852C6.987 19.743 5.247 20.111 4.123 19.877C3.889 18.753 4.257 17.013 5.148 16.122C5.919 15.352 6.965 15.267 7.849 16.151Z"
          />
        </g>
      </g>
      <g data-part="port" opacity="0">
        <path d="M2.52 3.15V6.68" />
      </g>
      <g data-part="starboard" opacity="0">
        <path d="M21.48 3.15V6.68" />
      </g>
    </AnimatedIcon>
  );
}

/** Launch. */
export function RocketIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="rocket-2">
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
