import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Log in, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function LoginIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="login">
      <g data-part="door">
        <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
      </g>
      <g data-part="arrow">
        <path data-fill="solid" d="M10 17l5-5-5-5" />
        <path d="M15 12H3" />
      </g>
      <g data-part="chime">
        <path d="M12.5 3.5 11 2M12.5 20.5 11 22" />
      </g>
    </AnimatedIcon>
  );
}

/** Log in 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function LoginIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="login-2">
      <g data-part="click">
        <path d="M24.17 11.26L25.78 9.47" />
        <path d="M24.5 12L26.9 12" />
        <path d="M24.17 12.74L25.78 14.53" />
      </g>
      <g data-part="key">
        <circle data-fill="solid" cx="6.5" cy="12" r="3.5" />
        <path d="M10 12h11" />
        <path d="M17 12v3.5M20.5 12v2.5" />
      </g>
    </AnimatedIcon>
  );
}

/** Log in 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function LoginIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="login-3">
      <g data-part="ok">
        <path d="M17.75 2.04L18.75 0.31" />
        <path d="M23.5 12L25.5 12" />
        <path d="M17.75 21.96L18.75 23.69" />
        <path d="M6.25 21.96L5.25 23.69" />
        <path d="M0.5 12L-1.5 12" />
        <path d="M6.25 2.04L5.25 0.31" />
      </g>
      <g data-part="field">
        <rect data-fill="solid" x="2.5" y="7.5" width="19" height="9" rx="3.5" />
        <g data-part="p1">
          <circle data-fill="hole" cx="7.5" cy="12" r="1" />
        </g>
        <g data-part="p2">
          <circle data-fill="hole" cx="12" cy="12" r="1" />
        </g>
        <g data-part="p3">
          <circle data-fill="hole" cx="16.5" cy="12" r="1" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
