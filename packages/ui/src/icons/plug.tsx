import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Plug. */
export function PlugIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="plug">
      <g data-part="cord">
        <path data-fill="ink" d="M12 16.35v.42c0 2.68 1.04 3.72 3.72 3.72h2.3" />
      </g>
      <g data-part="connector">
        <path data-fill="ink" d="M8.3 7.95V3.82M15.7 7.95V3.82" />
        <path data-fill="solid" d="M5.5 8.65v1.1c0 4.53 1.85 6.35 6.5 6.35s6.5-1.82 6.5-6.35v-1.1" />
        <path data-fill="ink" d="M4 8.3h16" />
      </g>
    </AnimatedIcon>
  );
}
