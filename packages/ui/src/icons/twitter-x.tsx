import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** X (Twitter), an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function TwitterXIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="twitter-x">
      <g data-part="broad">
        <path d="M4 3.5h4.2L20 20.5h-4.2z" />
      </g>
      <path data-part="thin-a" pathLength="1" d="M13.2 10.7l6.3-7.2" />
      <path data-part="thin-b" pathLength="1" d="M10.6 13.6 4.5 20.5" />
    </AnimatedIcon>
  );
}
