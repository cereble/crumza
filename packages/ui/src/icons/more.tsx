import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** More, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function MoreIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="more">
      <g data-part="dot-1">
        <circle data-fill="solid" cx="5" cy="12" r="1" />
      </g>
      <g data-part="dot-2">
        <circle data-fill="solid" cx="12" cy="12" r="1" />
      </g>
      <g data-part="dot-3">
        <circle data-fill="solid" cx="19" cy="12" r="1" />
      </g>
    </AnimatedIcon>
  );
}

/** More 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function MoreIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="more-2">
      <g data-part="echo">
        <circle cx="12" cy="12" r="9" />
      </g>
      <g data-part="ring">
        <circle data-fill="solid" cx="12" cy="12" r="9" />
      </g>
      <g data-part="dots">
        <g data-part="d1">
          <circle data-fill="hole" cx="7.5" cy="12" r="0.9" />
        </g>
        <g data-part="d2">
          <circle data-fill="hole" cx="12" cy="12" r="0.9" />
        </g>
        <g data-part="d3">
          <circle data-fill="hole" cx="16.5" cy="12" r="0.9" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** More 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function MoreIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="more-3">
      <g data-part="box">
        <rect data-fill="solid" x="3" y="3" width="18" height="18" rx="5" />
        <g data-part="d1">
          <circle data-fill="hole" cx="7.5" cy="12" r="0.9" />
        </g>
        <g data-part="d2">
          <circle data-fill="hole" cx="12" cy="12" r="0.9" />
        </g>
        <g data-part="d3">
          <circle data-fill="hole" cx="16.5" cy="12" r="0.9" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
