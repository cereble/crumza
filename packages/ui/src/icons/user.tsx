import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** User, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function UserIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="user">
      <g data-part="head">
        <circle data-fill="solid" cx="12" cy="7.5" r="3.75" />
      </g>
      <g data-part="body">
        <path data-fill="solid" d="M4.75 20.25c0-3.6 3.2-5.75 7.25-5.75s7.25 2.15 7.25 5.75" />
      </g>
      <g data-part="spark">
        <path d="M18.6 4.0v2.8M17.200000000000003 5.4h2.8" />
      </g>
    </AnimatedIcon>
  );
}

/** User 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function UserIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="user-2">
      <g data-part="echo">
        <circle cx="12" cy="12" r="9" />
      </g>
      <g data-part="coin">
        <circle data-fill="solid" cx="12" cy="12" r="9" />
        <g data-part="body">
          <path data-fill="cutout" d="M6.4 18.6a6.5 6.5 0 0 1 11.2 0" />
        </g>
        <g data-part="head">
          <circle data-fill="hole" cx="12" cy="10" r="3" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** User 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function UserIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="user-3">
      <g data-part="person">
        <g data-part="head">
          <circle data-fill="solid" cx="9" cy="7.5" r="3.5" />
        </g>
        <g data-part="body">
          <path data-fill="solid" d="M2.5 20a6.5 6.5 0 0 1 13 0" />
        </g>
      </g>
      <g data-part="spark">
        <path d="M22.11 6.89L23.38 5.62" />
        <path d="M22.11 13.11L23.38 14.38" />
        <path d="M15.89 13.11L14.62 14.38" />
        <path d="M15.89 6.89L14.62 5.62" />
      </g>
      <g data-part="orbit">
        <g data-part="plus">
          <path d="M19 7v6M16 10h6" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
