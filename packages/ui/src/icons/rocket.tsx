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
