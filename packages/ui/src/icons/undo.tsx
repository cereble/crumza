import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Undo. */
export function UndoIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="undo">
      <path data-part="turn" data-fill="ink" d="M8.14 9.5H13.9A6.5 6.5 0 0 1 20.3644 15.3206" />
      <path data-part="tail" data-fill="ink" d="M19.0911 12.0882A6.5 6.5 0 0 1 19.4716 19.3477" />
      <g data-part="tip">
        <path data-fill="ink" d="M4.07 9.5H9.84" />
        <path
          data-fill="solid"
          stroke="none"
          d="M8.7 4.98L4.35 8.35Q3.1 9.5 4.35 10.65L8.7 14.02H9.925C9.925 12.7 9.27 11.1 9.27 9.5S9.925 6.3 9.925 4.98Z"
        />
        <path
          data-fill="ink"
          d="M8.7 4.98C7.48 5.85 5.5 7.29 4.35 8.35Q3.1 9.5 4.35 10.65C5.5 11.71 7.48 13.15 8.7 14.02"
        />
      </g>
    </AnimatedIcon>
  );
}
