import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Handheld mic. */
export function HandheldMicIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="handheld-mic">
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
