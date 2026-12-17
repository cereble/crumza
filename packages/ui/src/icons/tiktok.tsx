import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** TikTok, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function TiktokIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="tiktok">
      <g data-part="echo-a">
        <path d="M13.5 2.5v14a4 4 0 1 1-4-4M13.5 2.5c.4 2.9 2.4 4.9 5.5 5.2" />
      </g>
      <g data-part="echo-b">
        <path d="M13.5 2.5v14a4 4 0 1 1-4-4M13.5 2.5c.4 2.9 2.4 4.9 5.5 5.2" />
      </g>
      <g data-part="note">
        <path d="M13.5 2.5v14a4 4 0 1 1-4-4M13.5 2.5c.4 2.9 2.4 4.9 5.5 5.2" />
      </g>
    </AnimatedIcon>
  );
}
