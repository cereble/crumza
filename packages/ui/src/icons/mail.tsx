import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Mail, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function MailIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="mail">
      <g data-part="lines">
        <path d="M1 9.5h3M0.5 12.5h4M1 15.5h3" />
      </g>
      <g data-part="env">
        <rect data-fill="solid" x="3" y="5.5" width="18" height="13.5" rx="3.25" />
        <g data-part="flap">
          <path data-fill="cutout" d="M3.9 8.3l6.6 4.9a2.5 2.5 0 0 0 3 0l6.6-4.9" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Mail 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function MailIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="mail-2">
      <g data-part="card">
        <rect x="7.5" y="4" width="9" height="8" rx="1.2" />
        <path d="M10 7h4M10 9.5h2.5" />
      </g>
      <g data-part="stars">
        <path d="M3.07 2.75L0.72 1.9" />
        <path d="M8.24 -2.72L7.25 -5.02" />
        <path d="M15.76 -2.72L16.75 -5.02" />
        <path d="M20.93 2.75L23.28 1.9" />
      </g>
      <g data-part="dust">
        <path d="M3.5 21.5h-2.5M20.5 21.5h2.5" />
      </g>
      <g data-part="jump">
        <g data-part="env">
          <path data-fill="solid" d="M3 10 12 4l9 6v8.5a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 18.5z" />
          <g data-part="vee">
            <path data-fill="cutout" d="M3.6 10.8 12 16l8.4-5.2" />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}
