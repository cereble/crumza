import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Scope. */
export function ScopeIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="scope">
      <g data-part="scope">
        <path
          data-fill="solid"
          stroke="none"
          d="M14.87 4.41C17.73 4.96 19.04 6.27 19.59 9.13L19.59 9.98H17.8C17.13 9.98 16.65 9.75 16.22 9.11Q15.69 8.31 14.89 7.78C14.25 7.35 14.02 6.87 14.02 6.2V4.41ZM19.59 14.87C19.04 17.73 17.73 19.04 14.87 19.59L14.02 19.59V17.8C14.02 17.13 14.25 16.65 14.89 16.22Q15.69 15.69 16.22 14.89C16.65 14.25 17.13 14.02 17.8 14.02H19.59ZM9.13 19.59C6.27 19.04 4.96 17.73 4.41 14.87L4.41 14.02H6.2C6.87 14.02 7.35 14.25 7.78 14.89Q8.31 15.69 9.11 16.22C9.75 16.65 9.98 17.13 9.98 17.8V19.59ZM4.41 9.13C4.96 6.27 6.27 4.96 9.13 4.41L9.98 4.41V6.2C9.98 6.87 9.75 7.35 9.11 7.78Q8.31 8.31 7.78 9.11C7.35 9.75 6.87 9.98 6.2 9.98H4.41Z"
        />
        <path d="M14.87 4.41C17.73 4.96 19.04 6.27 19.59 9.13M19.59 14.87C19.04 17.73 17.73 19.04 14.87 19.59M9.13 19.59C6.27 19.04 4.96 17.73 4.41 14.87M4.41 9.13C4.96 6.27 6.27 4.96 9.13 4.41" />
        <path data-part="vertical" d="M12 2.2V6.28" />
        <g transform="matrix(-1 0 0 1 24 0)">
          <path data-part="horizontal" d="M2.2 12H6.28" />
        </g>
        <g transform="matrix(1 0 0 -1 0 24)">
          <path data-part="vertical" d="M12 2.2V6.28" />
        </g>
        <path data-part="horizontal" d="M2.2 12H6.28" />
        <circle data-part="dot" cx="12" cy="12" r="1.74" fill="currentColor" stroke="none" />
      </g>
    </AnimatedIcon>
  );
}
