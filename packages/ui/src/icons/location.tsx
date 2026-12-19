import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Location. */
export function LocationIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="location">
      <g data-part="origin" opacity="0">
        <circle data-fill="solid" cx="4.74" cy="20.56" r="1.49" />
      </g>
      <g data-part="trail" opacity="0">
        <path data-fill="solid" d="M8.94 21.83Q9.41 21.98 9.9 22.03" />
      </g>
      <g data-part="last" opacity="0">
        <path data-fill="solid" d="M12.82 22.09Q13.31 22.03 13.76 21.91" />
      </g>
      <g data-part="lift">
        <g data-part="marker">
          <path
            data-fill="solid"
            d="M12 3.03C16.62 3.03 19.23 5.72 19.23 10.05C19.23 13.97 16.22 17.75 13.43 20.19Q12 21.46 10.57 20.19C7.78 17.75 4.77 13.97 4.77 10.05C4.77 5.72 7.38 3.03 12 3.03Z"
          />
          <g data-part="eye">
            <path
              data-fill="hole"
              d="M12 7.25C13.77 7.25 14.74 8.22 14.74 9.99S13.77 12.73 12 12.73S9.26 11.76 9.26 9.99S10.23 7.25 12 7.25Z"
            />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Crosshairs. */
export function LocationIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="location-2">
      <path
        data-part="frame"
        data-fill="solid"
        d="M12 4.82c4.48 0 7.18 2.7 7.18 7.18s-2.7 7.18 -7.18 7.18 -7.18 -2.7 -7.18 -7.18 2.7 -7.18 7.18 -7.18Z"
      />
      <path data-part="vertical" d="M12 2.18V4.38M12 19.62V21.82" />
      <path data-part="horizontal" d="M2.18 12H4.38M19.62 12H21.82" />
      <path
        data-part="point"
        data-fill="hole"
        fill="currentColor"
        stroke="none"
        d="M12 9.98c1.26 0 2.02 0.76 2.02 2.02s-0.76 2.02 -2.02 2.02 -2.02 -0.76 -2.02 -2.02 0.76 -2.02 2.02 -2.02Z"
      />
    </AnimatedIcon>
  );
}

/** Pin on ground. */
export function LocationIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="location-3">
      <path data-part="left" d="M5.72 20.05H12" />
      <path data-part="right" d="M12 20.05H18.28" />
      <g data-part="pin">
        <path d="M12 15.23V20.05" />
        <path
          data-fill="solid"
          d="M12 4.9C15.48 4.9 17.05 6.45 17.05 9.64C17.05 12.4 15.31 13.93 12.92 15.04Q12 15.52 11.08 15.04C8.69 13.93 6.95 12.4 6.95 9.64C6.95 6.45 8.52 4.9 12 4.9Z"
        />
        <path
          data-fill="hole"
          fill="currentColor"
          stroke="none"
          d="M12 8.16c1.069 0 1.71 0.641 1.71 1.71s-0.641 1.71 -1.71 1.71 -1.71 -0.641 -1.71 -1.71 0.641 -1.71 1.71 -1.71Z"
        />
      </g>
    </AnimatedIcon>
  );
}
