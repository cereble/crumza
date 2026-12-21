import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Maximize. */
export function MaximizeIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="maximize">
      <g data-part="frame" strokeDasharray="15.1 9.9" strokeDashoffset="-4.95">
        <path
          data-fill="ink"
          pathLength="100"
          d="M12 3.24H7.71C4.32 3.24 3.24 4.32 3.24 7.71V16.29C3.24 19.68 4.32 20.76 7.71 20.76H16.29C19.68 20.76 20.76 19.68 20.76 16.29V7.71C20.76 4.32 19.68 3.24 16.29 3.24Z"
        />
      </g>
      <g data-part="buttons" opacity="0">
        <path d="M6.96 6.73h.06M10.37 6.73h.06" />
      </g>
      <g data-part="toolbar" opacity="0">
        <path d="M3.81 10.34H20.19" />
      </g>
    </AnimatedIcon>
  );
}
