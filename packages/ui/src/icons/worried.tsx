import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Worried. */
export function WorriedIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="worried">
      <g data-part="head">
        <path
          data-fill="solid"
          d="M12 2.62c6.98 0 9.38 2.4 9.38 9.38S18.98 21.38 12 21.38 2.62 18.98 2.62 12 5.02 2.62 12 2.62Z"
        />
        <path data-part="left-brow" data-fill="cutout" d="M6.85 8.58c1.29-.21 2.09-.66 3.01-1.68" />
        <path data-part="right-brow" data-fill="cutout" d="M17.15 8.58c-1.29-.21-2.09-.66-3.01-1.68" />
        <g data-part="gaze">
          <g data-part="pupils">
            <ellipse data-fill="hole" fill="currentColor" stroke="none" cx="8.35" cy="12" rx="1.02" ry="1.5" />
            <ellipse data-fill="hole" fill="currentColor" stroke="none" cx="15.65" cy="12" rx="1.02" ry="1.5" />
          </g>
          <path data-part="lids" opacity="0" data-fill="cutout" d="M6.93 11.83q1.42.87 2.84 0m4.46 0q1.42.87 2.84 0" />
        </g>
        <path data-part="frown" data-fill="cutout" d="M9.26 17.15c1.33-1.97 4.15-1.97 5.48 0" />
      </g>
    </AnimatedIcon>
  );
}
