import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Instant camera. */
export function InstantCameraIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="instant-camera">
      <g data-part="photo">
        <path d="M6.08 10.24V18.68C6.08 21.03 6.81 21.78 9.18 21.78H14.82C17.19 21.78 17.92 21.03 17.92 18.68V10.24" />
        <g data-part="heart" opacity="0">
          <path
            data-fill="solid"
            d="M12 15.72C10.79 13.31 8.58 14.28 8.58 16.03C8.58 17.25 9.83 18.26 11.48 19.23C11.86 19.45 12.14 19.45 12.52 19.23C14.17 18.26 15.42 17.25 15.42 16.03C15.42 14.28 13.21 13.31 12 15.72Z"
          />
        </g>
      </g>
      <g data-part="body">
        <g data-part="shutter">
          <path
            data-fill="always"
            d="M5.74 5.3V3.68C5.74 2.5 6.1 2.14 7.3 2.14H8.08C9.28 2.14 9.64 2.5 9.64 3.68V5.3Z"
          />
        </g>
        <path
          data-fill="solid"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          d="M7.46 3.92H16.54C20.29 3.92 21.64 5.14 21.64 8.98V11.59C21.64 15.43 20.29 16.65 16.54 16.65H7.46C3.71 16.65 2.36 15.43 2.36 11.59V8.98C2.36 5.14 3.71 3.92 7.46 3.92Z"
        />
        <g data-part="lens">
          <circle data-fill="hole" cx="12" cy="10.28" r="3.34" />
        </g>
        <g data-part="lamp">
          <path data-fill="cutout" d="M17.67 7.58h.78" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
