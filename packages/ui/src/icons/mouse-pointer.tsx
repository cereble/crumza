import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Mouse pointer, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function MousePointerIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="mouse-pointer">
      <g data-part="click">
        <path d="M3.1 6.78L1.17 7.29" />
        <path d="M3.28 4.73L1.47 3.89" />
        <path d="M4.73 3.28L3.89 1.47" />
        <path d="M6.78 3.1L7.29 1.17" />
      </g>
      <g data-part="pointer">
        <path data-fill="solid" d="M6 6l4.5 13.5 2.3-6.3 6.7-2.7z" />
        <path d="M14 14l4.5 4.5" />
      </g>
    </AnimatedIcon>
  );
}
