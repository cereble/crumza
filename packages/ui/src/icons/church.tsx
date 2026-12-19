import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Church. */
export function ChurchIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="church">
      <g data-part="chapel">
        <path d="M2.59 16.72V18.91C2.59 20.35 3.14 20.91 4.59 20.91H6.81M17.19 20.91H19.41C20.86 20.91 21.41 20.35 21.41 18.91V16.72" />
        <g data-part="west">
          <path d="M2.59 18.22V16.53C2.59 15.54 2.81 15.24 3.72 14.75L6.81 13.06" />
        </g>
        <g data-part="east">
          <path d="M21.41 18.22V16.53C21.41 15.54 21.19 15.24 20.28 14.75L17.19 13.06" />
        </g>
        <path data-fill="solid" d="M6.81 14.2V20.91H10.17V17.23M13.83 17.23V20.91H17.19V14.2" />
        <g data-part="steeple">
          <path
            data-fill="solid"
            d="M6.81 19.14V12.38C6.81 11.27 7.03 10.79 7.96 10.1L10.86 7.99C11.72 7.31 12.28 7.31 13.14 7.99L16.04 10.1C16.97 10.79 17.19 11.27 17.19 12.38V19.14"
          />
          <path d="M12 2.57V7.49M9.97 4.4H14.03" />
        </g>
        <path data-fill="hole" stroke="none" d="M9.32 16.99H14.68V22.15H9.32Z" />
        <g data-part="door">
          <path
            data-fill="hole"
            d="M10.17 20.01V16.12C10.17 14.93 10.91 14.18 12 14.18S13.83 14.93 13.83 16.12V20.01"
          />
        </g>
      </g>
    </AnimatedIcon>
  );
}
