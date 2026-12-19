import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Rainbow. */
export function RainbowIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="rainbow">
      <g data-part="rise">
        <path data-part="outer" data-fill="ink" d="M2.3 16.5a9.7 9.7 0 1 1 19.4 0" />
        <path data-part="middle" d="M6.15 16.5a5.85 5.85 0 1 1 11.7 0" />
        <path data-part="inner" data-fill="ink" d="M10 16.5a2 2 0 1 1 4 0" />
      </g>
    </AnimatedIcon>
  );
}
