import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Add in square. */
export function AddInSquareIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="add-in-square">
      <g data-part="board">
        <path
          data-fill="solid"
          d="M9 2.9h6c4.5 0 6.1 1.6 6.1 6.1v6c0 4.5-1.6 6.1-6.1 6.1H9c-4.5 0-6.1-1.6-6.1-6.1V9c0-4.5 1.6-6.1 6.1-6.1Z"
        />
        <g data-part="rows">
          <path data-fill="cutout" data-part="first" d="M7.6 12h8.8" />
          <path data-fill="cutout" data-part="second" d="M12 7.6v8.8" />
          <g data-part="points" opacity="0">
            <circle data-fill="hole" stroke="none" fill="currentColor" cx="6.25" cy="10.05" r="1" />
            <circle data-fill="hole" stroke="none" fill="currentColor" cx="6.25" cy="13.95" r="1" />
          </g>
        </g>
        <g data-part="addition" opacity="0">
          <circle data-fill="hole" stroke="none" fill="currentColor" cx="6.25" cy="15.9" r="1" />
          <g data-part="writing" opacity="0">
            <path data-fill="cutout" d="M9.2 15.9h4.4" />
            <path data-fill="cutout" data-part="tail" d="M13.6 15.9H18" />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}
