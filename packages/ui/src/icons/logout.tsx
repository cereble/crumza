import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Log out, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function LogoutIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="logout">
      <g data-part="door">
        <path d="M9.5 20.5H6a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2h3.5" />
      </g>
      <g data-part="dust">
        <path d="M9 15.5l-1.5 1M9 8.5 7.5 7.5" />
      </g>
      <g data-part="arrow">
        <path d="M10 12h10.5" />
        <path data-fill="solid" d="M16.5 7.5 21 12l-4.5 4.5" />
      </g>
    </AnimatedIcon>
  );
}

/** Log out 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function LogoutIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="logout-2">
      <g data-part="flash">
        <path d="M12 2L12 -0.5" />
        <path d="M19.42 5.08L21.19 3.31" />
        <path d="M22.5 12.5L25 12.5" />
        <path d="M19.42 19.92L21.19 21.69" />
        <path d="M12 23L12 25.5" />
        <path d="M4.58 19.92L2.81 21.69" />
        <path d="M1.5 12.5L-1 12.5" />
        <path d="M4.58 5.08L2.81 3.31" />
      </g>
      <g data-part="pwr">
        <g data-part="arc">
          <path d="M7.4 6.4a8 8 0 1 0 9.2 0" />
        </g>
        <g data-part="bar">
          <path d="M12 3v8.5" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Log out 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function LogoutIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="logout-3">
      <g data-part="wake">
        <path d="M-1.5 9.5h3M-2.5 12H1M-1.5 14.5h3" />
      </g>
      <g data-part="ring">
        <path d="M15 5.07a8 8 0 1 0 0 13.86" />
      </g>
      <g data-part="arrow">
        <path d="M10 12h11" />
        <path data-fill="solid" d="M17.5 8.5 21 12l-3.5 3.5" />
      </g>
    </AnimatedIcon>
  );
}
