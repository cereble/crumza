import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Exit circle. */
export function ExitCircleIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="exit-circle">
      <g data-part="upper">
        <path data-fill="ink" d="M15.622 4.9698A8.48 8.48 0 0 0 3.8498 7.258A8.48 8.48 0 0 0 6.138 19.0302" />
      </g>
      <g data-part="lower">
        <path data-fill="ink" d="M15.622 19.0302A8.48 8.48 0 0 1 3.8498 16.742A8.48 8.48 0 0 1 6.138 4.9698" />
      </g>
      <g data-part="arrow">
        <g data-part="shaft">
          <path data-fill="ink" d="M10.26 12H19.7" />
        </g>
        <path
          data-fill="solid"
          stroke="none"
          d="M16.07 8.08V9.66C16.07 10.5 15.78 10.78 14.94 10.78V13.22C15.78 13.22 16.07 13.5 16.07 14.34V15.92L20.6 12Z"
        />
        <path d="M16.92 8.08L19.92 10.88C20.83 11.73 20.83 12.27 19.92 13.12L16.92 15.92" />
      </g>
    </AnimatedIcon>
  );
}
