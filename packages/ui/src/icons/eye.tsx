import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Eye, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function EyeIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="eye">
      <g data-part="eye">
        <path data-fill="solid" d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
        <g data-part="pupil">
          <circle data-fill="hole" cx="12" cy="12" r="3" />
        </g>
      </g>
      <g data-part="glint">
        <path d="M19 3.5v2.4M17.8 4.7h2.4" />
      </g>
    </AnimatedIcon>
  );
}

/** Eye 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function EyeIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="eye-2">
      <g data-part="sparks">
        <path d="M24.2 12L26.4 12" />
        <path d="M12 24.2L12 26.4" />
        <path d="M-0.2 12L-2.4 12" />
        <path d="M12 -0.2L12 -2.4" />
      </g>
      <g data-part="eye">
        <path data-fill="solid" d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
        <g data-part="pupil">
          <circle data-fill="hole" cx="12" cy="12" r="3" />
        </g>
      </g>
      <g data-part="slash">
        <path data-fill="cutout" d="M4 4l16 16" />
      </g>
    </AnimatedIcon>
  );
}

/** Eye 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function EyeIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="eye-3">
      <g data-part="jump">
        <g data-part="specs">
          <path d="M3.4 13.4 4.8 6.2M20.6 13.4 19.2 6.2" />
          <path d="M10.6 13.6a1.9 1.9 0 0 1 2.8 0" />
          <g data-part="lens-l">
            <circle data-fill="solid" cx="7" cy="14.5" r="3.7" />
            <g data-part="glint-l">
              <path data-fill="cutout" d="M5.7 15.8l2.6-2.6" />
            </g>
          </g>
          <g data-part="lens-r">
            <circle data-fill="solid" cx="17" cy="14.5" r="3.7" />
            <g data-part="glint-r">
              <path data-fill="cutout" d="M15.7 15.8l2.6-2.6" />
            </g>
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}
