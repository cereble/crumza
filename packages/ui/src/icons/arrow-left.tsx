import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Arrow left. */
export function ArrowLeftIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="arrow-left">
      <g data-part="flight">
        <path data-fill="ink" d="M4.84 12H19.45" />
      </g>
      <g data-part="crest">
        <path data-fill="ink" d="M4.55 12C4.91 10.89 5.48 10.29 6.32 9.42Q8.65 7 11.18 5.02" />
      </g>
      <g data-part="keel">
        <path data-fill="ink" d="M4.55 12C4.91 13.11 5.48 13.71 6.32 14.58Q8.65 17 11.18 18.98" />
      </g>
    </AnimatedIcon>
  );
}

/** Back in circle. */
export function ArrowLeftIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="arrow-left-2">
      <g data-part="ring">
        <circle data-fill="solid" cx="12" cy="12" r="9.25" />
        <g data-part="point">
          <path
            data-fill="cutout"
            d="M11.66 8.24Q10.08 9.61 8.55 11.09C7.86 11.75 7.86 12.25 8.55 12.91Q10.08 14.39 11.66 15.76"
          />
          <g data-part="shaft">
            <path data-fill="cutout" d="M8.12 12H16.34" />
          </g>
        </g>
        <g data-part="tail" opacity="0">
          <g data-part="upper">
            <path data-fill="cutout" d="M11.5 12C11.71 11.8 12.04 11.72 12.51 11.74Q14.64 11.81 16.72 12" />
          </g>
          <g data-part="lower">
            <path data-fill="cutout" d="M11.5 12C11.71 12.2 12.04 12.28 12.51 12.26Q14.64 12.19 16.72 12" />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Left from dot. */
export function ArrowLeftIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="arrow-left-3">
      <g data-part="pin">
        <circle data-fill="solid" cx="19.31" cy="12" r="2.31" />
      </g>
      <g data-part="dart">
        <path
          data-fill="ink"
          d="M9.68 6.32Q7.21 8.18 5.13 10.31C3.79 11.68 3.79 12.32 5.13 13.69Q7.21 15.82 9.68 17.68M4.36 12H13.45"
        />
      </g>
    </AnimatedIcon>
  );
}
