import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Users, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function UsersIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="users">
      <g data-part="back">
        <path d="M16 3.2a4 4 0 0 1 0 7.6" />
        <path d="M21 21v-1a5 5 0 0 0-3.5-4.8" />
      </g>
      <g data-part="front">
        <circle data-fill="solid" cx="9" cy="7" r="4" />
        <path data-fill="solid" d="M3 21v-1a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5v1" />
      </g>
      <g data-part="spark">
        <path d="M3.5 1.6v2.8M2.1 3h2.8" />
      </g>
    </AnimatedIcon>
  );
}

/** Users 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function UsersIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="users-2">
      <g data-part="dust">
        <path d="M14 21.5h1.6M18.4 21.5H20M6 21.5H4.4" />
      </g>
      <g data-part="b">
        <circle data-fill="solid" cx="16.5" cy="8" r="3" />
        <path data-fill="solid" d="M11.5 19.5a5 5 0 0 1 10 0" />
      </g>
      <g data-part="a">
        <circle data-fill="solid" cx="7.5" cy="8" r="3" />
        <path data-fill="solid" d="M2.5 19.5a5 5 0 0 1 10 0" />
      </g>
    </AnimatedIcon>
  );
}

/** Users 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function UsersIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="users-3">
      <g data-part="trio">
        <g data-part="p1">
          <g data-part="h1">
            <circle data-fill="solid" cx="12" cy="5.2" r="2.2" />
            <path data-fill="solid" d="M8.5 11.6a3.5 3.5 0 0 1 7 0" />
          </g>
        </g>
        <g data-part="p2">
          <g data-part="h2">
            <circle data-fill="solid" cx="6.5" cy="14.2" r="2.2" />
            <path data-fill="solid" d="M3 20.6a3.5 3.5 0 0 1 7 0" />
          </g>
        </g>
        <g data-part="p3">
          <g data-part="h3">
            <circle data-fill="solid" cx="17.5" cy="14.2" r="2.2" />
            <path data-fill="solid" d="M14 20.6a3.5 3.5 0 0 1 7 0" />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}
