import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Frown, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function FrownIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="frown">
      <g data-part="sigh">
        <path d="M21.5 15.5H24M21 18.5h2" />
      </g>
      <g data-part="face">
        <circle data-fill="solid" cx="12" cy="12" r="9" />
        <g data-part="look">
          <g data-part="eyes">
            <path data-fill="cutout" d="M9 8.5v1.5M15 8.5v1.5" />
          </g>
          <g data-part="mouth">
            <path data-fill="cutout" d="M8 16.6c1-1.4 2.4-2.1 4-2.1s3 .7 4 2.1" />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Frown 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function FrownIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="frown-2">
      <g data-part="splash">
        <path d="M14.3 23.8l-1.7-.7M18.7 23.8l1.7-.7" />
      </g>
      <g data-part="face">
        <circle data-fill="solid" cx="12" cy="12" r="9" />
        <g data-part="eyes">
          <path data-fill="cutout" d="M8.5 8.5v1M15.5 8.5v1" />
        </g>
        <g data-part="mouth">
          <path data-fill="cutout" d="M9.75 17.2a3 3 0 0 1 4.5 0" />
        </g>
        <g data-part="tear">
          <path data-fill="hole" d="M16.5 12.4c-.6.9-.9 1.4-.9 1.9a.9.9 0 0 0 1.8 0c0-.5-.3-1-.9-1.9z" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Frown 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function FrownIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="frown-3">
      <g data-part="gloom">
        <path d="M7.5 0v3M12 -1v3.5M16.5 0v3" />
      </g>
      <g data-part="face">
        <rect data-fill="solid" x="3" y="3" width="18" height="18" rx="5.5" />
        <g data-part="brows">
          <path data-fill="cutout" d="M6.5 9l3-1.5M17.5 9l-3-1.5" />
        </g>
        <g data-part="eyes">
          <path data-fill="cutout" d="M8.5 11.5v1.5M15.5 11.5v1.5" />
        </g>
        <g data-part="mouth">
          <path data-fill="cutout" d="M9 17c.8-1 1.8-1.5 3-1.5s2.2.5 3 1.5" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
