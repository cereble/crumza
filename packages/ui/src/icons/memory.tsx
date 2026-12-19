import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Memory. */
export function MemoryIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="memory">
      <g data-part="stick">
        <path data-fill="ink" d="M4.84 16.29v2.5M8.4 16.29v2.5M15.6 16.29v2.5M19.16 16.29v2.5" />
        <path
          data-fill="solid"
          d="M5.8 6.12h12.4c2.24 0 3.04.8 3.04 3.04v3.9c0 2.24-.8 3.04-3.04 3.04h-3.66c-1.12 0-.34-1.5-2.54-1.5s-1.42 1.5-2.54 1.5H5.8c-2.24 0-3.04-.8-3.04-3.04v-3.9c0-2.24.8-3.04 3.04-3.04Z"
        />
      </g>
      <g data-part="west">
        <path
          data-fill="hole"
          fill="currentColor"
          stroke="none"
          d="M6.36 8.69h.8q1 0 1 1v1.53q0 1-1 1h-.8q-1 0-1-1v-1.53q0-1 1-1Z"
        />
      </g>
      <g data-part="middle">
        <path
          data-fill="hole"
          fill="currentColor"
          stroke="none"
          d="M11.6 8.69h.8q1 0 1 1v1.53q0 1-1 1h-.8q-1 0-1-1v-1.53q0-1 1-1Z"
        />
      </g>
      <g data-part="east">
        <path
          data-fill="hole"
          fill="currentColor"
          stroke="none"
          d="M16.84 8.69h.8q1 0 1 1v1.53q0 1-1 1h-.8q-1 0-1-1v-1.53q0-1 1-1Z"
        />
      </g>
    </AnimatedIcon>
  );
}
