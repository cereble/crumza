import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** List check. */
export function ListCheckIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="list-check">
      <g data-part="top-line">
        <path data-fill="ink" d="M11.37 5.38H20.46" />
      </g>
      <g data-part="top-bullet" opacity="0">
        <path data-fill="bead" d="M3.15 5.38c0-.56.22-.78.78-.78s.78.22.78.78-.22.78-.78.78-.78-.22-.78-.78Z" />
      </g>
      <g data-part="top-tick">
        <path data-fill="ink" d="M2.72 5.35c.51.37.94.98 1.35 1.39.39.38.71.38 1.07-.04.96-1.11 1.66-2.13 2.69-3.14" />
      </g>
      <g data-part="middle-line">
        <path data-fill="ink" d="M11.37 12H20.46" />
      </g>
      <g data-part="middle-bullet" opacity="0">
        <path data-fill="bead" d="M3.15 12c0-.56.22-.78.78-.78s.78.22.78.78-.22.78-.78.78-.78-.22-.78-.78Z" />
      </g>
      <g data-part="middle-tick">
        <path data-fill="ink" d="M2.72 11.97c.51.37.94.98 1.35 1.39.39.38.71.38 1.07-.04.96-1.11 1.66-2.13 2.69-3.14" />
      </g>
      <g data-part="bottom-line">
        <path data-fill="ink" d="M11.37 18.62H17.71" />
      </g>
      <g data-part="bottom-bullet" opacity="0">
        <path data-fill="bead" d="M3.15 18.62c0-.56.22-.78.78-.78s.78.22.78.78-.22.78-.78.78-.78-.22-.78-.78Z" />
      </g>
      <g data-part="bottom-tick">
        <path data-fill="ink" d="M2.72 18.59c.51.37.94.98 1.35 1.39.39.38.71.38 1.07-.04.96-1.11 1.66-2.13 2.69-3.14" />
      </g>
    </AnimatedIcon>
  );
}
