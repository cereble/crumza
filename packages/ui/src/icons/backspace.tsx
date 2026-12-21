import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Backspace. */
export function BackspaceIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="backspace">
      <g data-part="key">
        <path
          data-fill="solid"
          d="M3.6 14c-1.3-1.5-1.3-2.5 0-4l2.78-3.21c1.46-1.67 2.5-2.24 4.85-2.24h5.42c3.42 0 4.45 1.03 4.45 4.45v6c0 3.42-1.03 4.45-4.45 4.45h-5.42c-2.35 0-3.39-.57-4.85-2.24Z"
        />
        <circle
          data-part="first"
          opacity="0"
          data-fill="hole"
          stroke="none"
          fill="currentColor"
          cx="8.76"
          cy="12"
          r="1.02"
        />
        <circle
          data-part="middle"
          opacity="0"
          data-fill="hole"
          stroke="none"
          fill="currentColor"
          cx="11.82"
          cy="12"
          r="1.02"
        />
        <circle
          data-part="last"
          opacity="0"
          data-fill="hole"
          stroke="none"
          fill="currentColor"
          cx="14.88"
          cy="12"
          r="1.02"
        />
        <g data-part="caret">
          <path data-fill="cutout" data-part="down" d="M11.06 9.32l5.36 5.36" />
          <path data-fill="cutout" data-part="up" d="M16.42 9.32l-5.36 5.36" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
