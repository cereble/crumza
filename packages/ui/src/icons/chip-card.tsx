import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Chip card. */
export function ChipCardIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="chip-card">
      <g data-part="slot" opacity="0">
        <path d="M3.2 19.15C3.2 21.02 3.95 21.65 5.88 21.65H18.12C20.05 21.65 20.8 21.02 20.8 19.15" />
      </g>
      <g data-part="board">
        <path data-fill="ink" d="M7.35 15.86V19.65M12 15.86V19.65M16.65 15.86V19.65" />
        <path
          data-fill="solid"
          d="M7.1 4.28H14.39C15.84 4.28 16.47 4.54 17.49 5.5L19.42 7.33C20.4 8.26 20.83 8.93 20.83 10.28V11.54C20.83 14.39 19.82 15.4 16.97 15.4H7.1C4.25 15.4 3.17 14.39 3.17 11.54V8.14C3.17 5.29 4.25 4.28 7.1 4.28Z"
        />
        <path
          data-fill="hole"
          d="M8.77 7.42C10.54 7.42 11.12 8 11.12 9.84S10.54 12.26 8.77 12.26S6.42 11.68 6.42 9.84S7 7.42 8.77 7.42Z"
        />
        <g data-part="status">
          <g data-part="arm" opacity="0">
            <path data-fill="cutout" d="M14.4 10.6H16.27" />
          </g>
          <g data-part="tick">
            <path data-fill="cutout" d="M14.4 10.6H17.62" />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}
