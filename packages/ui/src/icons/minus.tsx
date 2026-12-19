import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Minus. */
export function MinusIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="minus">
      <g data-part="operator">
        <path data-part="rest" data-fill="ink" d="M4 12H20" />
        <path data-part="core" opacity="0" data-fill="ink" d="M7.6 12H16.4" />
        <path opacity="0" data-part="left" data-fill="ink" d="M7.6 12H4" />
        <path opacity="0" data-part="right" data-fill="ink" d="M16.4 12H20" />
      </g>
      <g data-part="one" opacity="0">
        <path data-fill="ink" d="M14.81 8.15C15.84 7.51 16.66 6.84 17.43 6.12C17.98 5.6 18.36 5.77 18.36 6.53V18.1" />
        <path data-fill="ink" d="M15.68 18.1H21.04" />
      </g>
    </AnimatedIcon>
  );
}

/** Minus in circle. */
export function MinusIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="minus-2">
      <g data-part="button">
        <circle data-fill="solid" cx="12" cy="12" r="9.25" />
        <path data-part="bar" data-fill="cutout" d="M7.6 12H16.4" />
        <circle
          data-part="left"
          data-fill="hole"
          opacity="0"
          stroke="none"
          fill="currentColor"
          cx="8.04"
          cy="14.39"
          r="1.27"
        />
        <circle
          data-part="middle"
          data-fill="hole"
          opacity="0"
          stroke="none"
          fill="currentColor"
          cx="12"
          cy="14.39"
          r="1.27"
        />
        <circle
          data-part="right"
          data-fill="hole"
          opacity="0"
          stroke="none"
          fill="currentColor"
          cx="15.96"
          cy="14.39"
          r="1.27"
        />
      </g>
    </AnimatedIcon>
  );
}

/** Minus in square. */
export function MinusIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="minus-3">
      <g data-part="board">
        <path
          data-fill="solid"
          d="M9 2.9h6c4.5 0 6.1 1.6 6.1 6.1v6c0 4.5-1.6 6.1-6.1 6.1H9c-4.5 0-6.1-1.6-6.1-6.1V9c0-4.5 1.6-6.1 6.1-6.1Z"
        />
        <circle
          data-part="marker"
          data-fill="hole"
          opacity="0"
          stroke="none"
          fill="currentColor"
          cx="6.25"
          cy="8.1"
          r="1"
        />
        <path data-part="entry" data-fill="cutout" opacity="0" d="M9.2 8.1H18" />
        <g data-part="middle">
          <path data-part="bar" data-fill="cutout" d="M7.6 12h8.8" />
          <circle
            data-part="point"
            data-fill="hole"
            opacity="0"
            stroke="none"
            fill="currentColor"
            cx="6.25"
            cy="12"
            r="1"
          />
        </g>
        <g data-part="last" opacity="0">
          <circle data-fill="hole" stroke="none" fill="currentColor" cx="6.25" cy="15.9" r="1" />
          <path data-fill="cutout" d="M9.2 15.9H18" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
