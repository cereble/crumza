import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Minus in square. */
export function MinusInSquareIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="minus-in-square">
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
