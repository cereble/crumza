import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Stack Overflow, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function StackoverflowIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="stackoverflow">
      <g data-part="tray">
        <path d="M5 14.5v6h13v-6" />
      </g>
      <g data-part="bar-a">
        <path d="M8 17.5h7" />
      </g>
      <g data-part="bar-b">
        <path d="M8.2 14 15 15.4" />
      </g>
      <g data-part="bar-c">
        <path d="M9.3 10.4l6.3 3" />
      </g>
      <g data-part="bar-d">
        <path d="M11.5 7l5.3 4.5" />
      </g>
      <g data-part="bar-e">
        <path d="M14.5 4.2l4 5.4" />
      </g>
    </AnimatedIcon>
  );
}
