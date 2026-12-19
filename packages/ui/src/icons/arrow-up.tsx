import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Arrow up. */
export function ArrowUpIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="arrow-up">
      <g data-part="flight">
        <path data-fill="ink" d="M12 4.84L12 19.45" />
      </g>
      <g data-part="crest">
        <path data-fill="ink" d="M12 4.55C13.11 4.91 13.71 5.48 14.58 6.32Q17 8.65 18.98 11.18" />
      </g>
      <g data-part="keel">
        <path data-fill="ink" d="M12 4.55C10.89 4.91 10.29 5.48 9.42 6.32Q7 8.65 5.02 11.18" />
      </g>
    </AnimatedIcon>
  );
}

/** Up in circle. */
export function ArrowUpIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="arrow-up-2">
      <g data-part="ring">
        <circle data-fill="solid" cx="12" cy="12" r="9.25" />
        <g data-part="point">
          <path
            data-fill="cutout"
            d="M15.76 11.66Q14.39 10.08 12.91 8.55C12.25 7.86 11.75 7.86 11.09 8.55Q9.61 10.08 8.24 11.66"
          />
          <g data-part="shaft">
            <path data-fill="cutout" d="M12 8.12V16.34" />
          </g>
        </g>
        <g data-part="tail" opacity="0">
          <g data-part="left">
            <path data-fill="cutout" d="M12 11.5C11.8 11.71 11.72 12.04 11.74 12.51Q11.81 14.64 12 16.72" />
          </g>
          <g data-part="right">
            <path data-fill="cutout" d="M12 11.5C12.2 11.71 12.28 12.04 12.26 12.51Q12.19 14.64 12 16.72" />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Up from dot. */
export function ArrowUpIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="arrow-up-3">
      <g data-part="pin">
        <circle data-fill="solid" cx="12" cy="19.31" r="2.31" />
      </g>
      <g data-part="dart">
        <path
          data-fill="ink"
          d="M17.68 9.68Q15.82 7.21 13.69 5.13C12.32 3.79 11.68 3.79 10.31 5.13Q8.18 7.21 6.32 9.68M12 4.36V13.45"
        />
      </g>
    </AnimatedIcon>
  );
}
