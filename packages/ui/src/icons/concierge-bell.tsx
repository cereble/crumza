import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Concierge bell. */
export function ConciergeBellIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="concierge-bell">
      <g data-part="left" opacity="0">
        <path d="M3.03 7.62C3.74 6.25 4.61 5.43 5.78 4.86" />
      </g>
      <g data-part="right" opacity="0">
        <path d="M20.97 7.62C20.26 6.25 19.39 5.43 18.22 4.86" />
      </g>
      <g data-part="bell">
        <path d="M12 5.41V8.01" />
        <g data-part="button">
          <path d="M9.38 3.12H14.62M12 3.12V6.02" />
        </g>
        <g data-part="dome">
          <path
            data-fill="solid"
            d="M12 8.01C7.42 8.01 4.32 10.7 3.93 14.49C3.82 15.55 4.2 16.04 5.39 16.04H18.61C19.8 16.04 20.18 15.55 20.07 14.49C19.68 10.7 16.58 8.01 12 8.01Z"
          />
          <g data-part="polish">
            <path data-fill="cutout" d="M9.76 12.35C10.42 12.01 11.27 11.84 11.88 11.84" />
          </g>
        </g>
      </g>
      <g data-part="base">
        <path data-fill="ink" d="M2.53 20.84H21.47" />
      </g>
    </AnimatedIcon>
  );
}
