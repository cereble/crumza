import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Code, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function CodeIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="code">
      <g data-part="left">
        <path d="M8 7l-5 5 5 5" />
      </g>
      <g data-part="right">
        <path d="M16 7l5 5-5 5" />
      </g>
      <g data-part="slash">
        <path d="M13.75 5l-3.5 14" />
      </g>
    </AnimatedIcon>
  );
}
