import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Camera. */
export function CameraIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="camera">
      <g data-part="print" opacity="0">
        <path
          data-fill="paper"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          d="M5.48 8.34C5.48 5.51 6.25 4.53 9.31 4.53H14.69C17.75 4.53 18.52 5.51 18.52 8.34V16.46C18.52 19.29 17.75 20.27 14.69 20.27H9.31C6.25 20.27 5.48 19.29 5.48 16.46Z"
        />
        <path d="M5.72 16.6H18.28" />
        <g data-part="hills">
          <path d="M5.77 14.23C7.08 13.12 7.53 11.4 9.96 13.09L11.78 11.38C14.21 8.99 15.12 11.93 18.29 13.49" />
        </g>
        <g data-part="sun">
          <path data-fill="ink" d="M9.61 8.56h.04" />
        </g>
      </g>
      <g data-part="body">
        <path
          data-fill="solid"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          d="M10.63 3.44H13.37C16.14 3.44 15.12 5.95 17.62 6.17C20.64 6.44 21.67 7.97 21.67 11.76V14.69C21.67 19.18 20.11 20.53 15.69 20.53H8.31C3.89 20.53 2.33 19.18 2.33 14.69V11.76C2.33 7.97 3.36 6.44 6.38 6.17C8.88 5.95 7.86 3.44 10.63 3.44Z"
        />
        <g data-part="lens">
          <circle data-fill="hole" cx="12" cy="13" r="3.78" />
        </g>
        <g data-part="indicator">
          <path data-fill="cutout" d="M17.69 9.64h.62" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Instant camera. */
export function CameraIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="camera-2">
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

/** Aperture. */
export function CameraIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="camera-3">
      <g data-part="barrel">
        <circle data-fill="solid" cx="12" cy="12" r="9.78" />
        <g transform="rotate(0 12 12)">
          <g data-part="blade" strokeDasharray="1">
            <path pathLength="1" d="M20.61 12l0.955 -0.775" />
            <path data-fill="cutout" pathLength="1" d="M20.61 12A19.4 19.4 0 0 1 10.759 16.192" />
          </g>
        </g>
        <g transform="rotate(60 12 12)">
          <g data-part="blade" strokeDasharray="1">
            <path pathLength="1" d="M20.61 12l0.955 -0.775" />
            <path data-fill="cutout" pathLength="1" d="M20.61 12A19.4 19.4 0 0 1 10.759 16.192" />
          </g>
        </g>
        <g transform="rotate(120 12 12)">
          <g data-part="blade" strokeDasharray="1">
            <path pathLength="1" d="M20.61 12l0.955 -0.775" />
            <path data-fill="cutout" pathLength="1" d="M20.61 12A19.4 19.4 0 0 1 10.759 16.192" />
          </g>
        </g>
        <g transform="rotate(180 12 12)">
          <g data-part="blade" strokeDasharray="1">
            <path pathLength="1" d="M20.61 12l0.955 -0.775" />
            <path data-fill="cutout" pathLength="1" d="M20.61 12A19.4 19.4 0 0 1 10.759 16.192" />
          </g>
        </g>
        <g transform="rotate(240 12 12)">
          <g data-part="blade" strokeDasharray="1">
            <path pathLength="1" d="M20.61 12l0.955 -0.775" />
            <path data-fill="cutout" pathLength="1" d="M20.61 12A19.4 19.4 0 0 1 10.759 16.192" />
          </g>
        </g>
        <g transform="rotate(300 12 12)">
          <g data-part="blade" strokeDasharray="1">
            <path pathLength="1" d="M20.61 12l0.955 -0.775" />
            <path data-fill="cutout" pathLength="1" d="M20.61 12A19.4 19.4 0 0 1 10.759 16.192" />
          </g>
        </g>
        <g data-part="pupil">
          <circle data-fill="hole" cx="12" cy="12" r="3.8" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
