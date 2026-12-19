import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Arrow right. */
export function ArrowRightIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="arrow-right">
      <g data-part="flight">
        <path data-fill="ink" d="M19.16 12L4.55 12" />
      </g>
      <g data-part="crest">
        <path data-fill="ink" d="M19.45 12C19.09 13.11 18.52 13.71 17.68 14.58Q15.35 17 12.82 18.98" />
      </g>
      <g data-part="keel">
        <path data-fill="ink" d="M19.45 12C19.09 10.89 18.52 10.29 17.68 9.42Q15.35 7 12.82 5.02" />
      </g>
    </AnimatedIcon>
  );
}

/** Forward in circle. */
export function ArrowRightIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="arrow-right-2">
      <g data-part="ring">
        <circle data-fill="solid" cx="12" cy="12" r="9.25" />
        <g data-part="point">
          <path
            data-fill="cutout"
            d="M12.34 8.24Q13.92 9.61 15.45 11.09C16.14 11.75 16.14 12.25 15.45 12.91Q13.92 14.39 12.34 15.76"
          />
          <g data-part="shaft">
            <path data-fill="cutout" d="M15.88 12H7.66" />
          </g>
        </g>
        <g data-part="tail" opacity="0">
          <g data-part="upper">
            <path data-fill="cutout" d="M12.5 12C12.29 11.8 11.96 11.72 11.49 11.74Q9.36 11.81 7.28 12" />
          </g>
          <g data-part="lower">
            <path data-fill="cutout" d="M12.5 12C12.29 12.2 11.96 12.28 11.49 12.26Q9.36 12.19 7.28 12" />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Right from dot. */
export function ArrowRightIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="arrow-right-3">
      <g data-part="pin">
        <circle data-fill="solid" cx="4.69" cy="12" r="2.31" />
      </g>
      <g data-part="dart">
        <path
          data-fill="ink"
          d="M14.32 6.32Q16.79 8.18 18.87 10.31C20.21 11.68 20.21 12.32 18.87 13.69Q16.79 15.82 14.32 17.68M19.64 12H10.55"
        />
      </g>
    </AnimatedIcon>
  );
}
