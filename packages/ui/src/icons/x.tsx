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

/** Close circle. */
export function XIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="x-2">
      <circle data-part="rim" data-fill="solid" cx="12" cy="12" r="9.25" />
      <path data-part="falling" data-fill="cutout" d="M8.8 8.8l6.4 6.4" />
      <path data-part="rising" data-fill="cutout" d="M8.8 15.2l6.4-6.4" />
    </AnimatedIcon>
  );
}

/** Backspace. */
export function XIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="x-3">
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
