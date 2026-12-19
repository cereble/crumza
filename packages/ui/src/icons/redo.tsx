import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Redo. */
export function RedoIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="redo">
      <path data-part="turn" data-fill="ink" d="M15.86 9.5H10.1A6.5 6.5 0 0 0 3.6356 15.3206" />
      <path data-part="tail" data-fill="ink" d="M4.9089 12.0882A6.5 6.5 0 0 0 4.5284 19.3477" />
      <g data-part="tip">
        <path
          data-fill="solid"
          stroke="none"
          d="M15.3 4.98L19.65 8.35Q20.9 9.5 19.65 10.65L15.3 14.02H14.075C14.075 12.7 14.73 11.1 14.73 9.5S14.075 6.3 14.075 4.98Z"
        />
        <path
          data-fill="ink"
          d="M19.93 9.5H14.16M15.3 4.98C16.52 5.85 18.5 7.29 19.65 8.35Q20.9 9.5 19.65 10.65C18.5 11.71 16.52 13.15 15.3 14.02"
        />
      </g>
    </AnimatedIcon>
  );
}
