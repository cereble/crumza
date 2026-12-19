import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Bell. */
export function BellIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="bell">
      <g data-part="suspension">
        <path d="M12 2.52V4" />
        <g data-part="dome">
          <path
            data-fill="solid"
            d="M12 4.16C8.23 4.16 5.9 6.49 5.68 10.15C5.49 13.2 3.46 13.24 3.46 15.18C3.46 16.86 5.12 17.28 12 17.28S20.54 16.86 20.54 15.18C20.54 13.24 18.51 13.2 18.32 10.15C18.1 6.49 15.77 4.16 12 4.16Z"
          />
          <g data-part="reflection">
            <path data-fill="cutout" d="M8.94 9.52C9.14 8.38 9.93 7.62 11.05 7.39" />
          </g>
          <g data-part="clapper">
            <path data-fill="ink" d="M9.64 20.4C10.57 22.17 13.43 22.17 14.36 20.4" />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Concierge bell. */
export function BellIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="bell-2">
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
