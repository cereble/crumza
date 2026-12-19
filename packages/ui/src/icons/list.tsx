import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** List. */
export function ListIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="list">
      <g data-part="top-line">
        <path data-fill="ink" d="M8.82 5.38H20.46" />
      </g>
      <g data-part="top-bullet">
        <path data-fill="bead" d="M3.15 5.38c0-.56.22-.78.78-.78s.78.22.78.78-.22.78-.78.78-.78-.22-.78-.78Z" />
      </g>
      <g data-part="middle-line">
        <path data-fill="ink" d="M8.82 12H20.46" />
      </g>
      <g data-part="middle-bullet">
        <path data-fill="bead" d="M3.15 12c0-.56.22-.78.78-.78s.78.22.78.78-.22.78-.78.78-.78-.22-.78-.78Z" />
      </g>
      <g data-part="bottom-line">
        <path data-fill="ink" d="M8.82 18.62H16.85" />
      </g>
      <g data-part="bottom-bullet">
        <path data-fill="bead" d="M3.15 18.62c0-.56.22-.78.78-.78s.78.22.78.78-.22.78-.78.78-.78-.22-.78-.78Z" />
      </g>
    </AnimatedIcon>
  );
}
