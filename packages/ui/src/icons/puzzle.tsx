import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Puzzle, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function PuzzleIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="puzzle">
      <g data-part="click">
        <path d="M4 5.5L2.73 4.23" />
        <path d="M19 5.5L20.27 4.23" />
        <path d="M19 20.5L20.27 21.77" />
        <path d="M4 20.5L2.73 21.77" />
      </g>
      <g data-part="piece">
        <path
          data-fill="solid"
          d="M4 8.5h4.5a2.2 2.2 0 1 1 3 0H16V13a2.2 2.2 0 1 1 0 3v4.5h-4.5a2.2 2.2 0 1 0-3 0H4V16a2.2 2.2 0 1 0 0-3z"
        />
      </g>
    </AnimatedIcon>
  );
}
