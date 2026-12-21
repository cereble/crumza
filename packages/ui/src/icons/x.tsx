import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** X. */
export function XIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="x">
      <g data-part="window">
        <path
          data-part="frame"
          opacity="0"
          d="M9 2.9h6c4.5 0 6.1 1.6 6.1 6.1v6c0 4.5-1.6 6.1-6.1 6.1H9c-4.5 0-6.1-1.6-6.1-6.1V9c0-4.5 1.6-6.1 6.1-6.1ZM3.32 14.95H20.68"
        />
        <g data-part="buttons" opacity="0">
          <circle data-fill="always" stroke="none" fill="currentColor" cx="6.51" cy="9.1" r="1.01" />
          <circle data-fill="always" stroke="none" fill="currentColor" cx="9.61" cy="9.1" r="1.01" />
        </g>
        <g data-part="close">
          <path data-part="rest" data-fill="ink" d="M5.6 5.6L18.4 18.4M5.6 18.4L18.4 5.6" />
          <path data-part="core" opacity="0" data-fill="ink" d="M9.68 9.68L14.32 14.32M9.68 14.32L14.32 9.68" />
          <path data-part="northwest" opacity="0" data-fill="ink" d="M9.68 9.68L5.6 5.6" />
          <path data-part="northeast" opacity="0" data-fill="ink" d="M14.32 9.68L18.4 5.6" />
          <path data-part="southwest" opacity="0" data-fill="ink" d="M9.68 14.32L5.6 18.4" />
          <path data-part="southeast" opacity="0" data-fill="ink" d="M14.32 14.32L18.4 18.4" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
