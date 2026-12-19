import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Mic. */
export function MicIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="mic">
      <g data-part="pickup">
        <path
          data-fill="solid"
          d="M12 2.85C14.72 2.85 15.65 3.78 15.65 6.5V10.65C15.65 13.37 14.72 14.3 12 14.3C9.28 14.3 8.35 13.37 8.35 10.65V6.5C8.35 3.78 9.28 2.85 12 2.85Z"
        />
        <path data-fill="cutout" d="M12.3 6.25H14.55M12.3 10.75H14.55" />
      </g>
      <path data-fill="ink" d="M4.25 11.15C4.25 20.35 19.75 20.35 19.75 11.15M12 18.05V21.5" />
      <path data-part="levels" opacity="0" d="M5.2 4.15V7.35M18.8 4.15V7.35" />
      <path data-part="echo" opacity="0" d="M2.15 4.8V6.7M21.85 4.8V6.7" />
    </AnimatedIcon>
  );
}

/** Handheld mic. */
export function MicIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="mic-2">
      <g data-part="head">
        <circle data-fill="solid" cx="15.63" cy="8.37" r="5.05" />
        <g data-part="handle">
          <path
            data-fill="solid"
            d="M10.77 9.75A5.05 5.05 0 0 0 14.25 13.23C13.88 13.13 13.75 13.29 13.35 13.64L6.97 19.38C6.08 20.20 5.35 20.11 4.62 19.38S3.80 17.92 4.62 17.03L10.36 10.65C10.71 10.25 10.87 10.12 10.77 9.75Z"
          />
          <path
            data-part="grille"
            data-fill="cutout"
            d="M15.23 5.78Q16.32 7.68 18.22 8.77M12.98 8.03Q14.07 9.93 15.97 11.02"
          />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Studio mic. */
export function MicIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="mic-3">
      <path data-fill="ink" d="M7.46 21.41C9.65 20.31 14.35 20.31 16.54 21.41" />
      <g data-part="pivot">
        <path data-fill="ink" d="M12 15.34V20.34" />
        <g data-part="head">
          <path
            data-fill="solid"
            d="M12 1.95C15.86 1.95 17.11 3.53 17.11 7.15V9.85C17.11 13.47 15.86 15.05 12 15.05S6.89 13.47 6.89 9.85V7.15C6.89 3.53 8.14 1.95 12 1.95Z"
          />
          <g data-part="grille">
            <path
              data-fill="cutout"
              d="M10.22 6.39C11.36 6.24 12.64 6.24 13.78 6.39M10.35 10.61C11.41 10.76 12.59 10.76 13.65 10.61"
            />
          </g>
        </g>
      </g>
      <g data-part="west" opacity="0">
        <path d="M1.65 5.6Q3.35 8.5 1.65 11.4" />
      </g>
      <g data-part="east" opacity="0">
        <path d="M22.35 5.6Q20.65 8.5 22.35 11.4" />
      </g>
    </AnimatedIcon>
  );
}
