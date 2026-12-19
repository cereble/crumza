import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Square off. */
export function SquareOffIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="square-off">
      <g data-part="upper">
        <path
          data-fill="solid"
          stroke="none"
          d="M10.03 3.85H15.02C18.9 3.85 20.15 5.1 20.15 8.98V13.97L19.549 14.571 9.429 4.451Z"
        />
        <path d="M10.03 3.85H15.02C18.9 3.85 20.15 5.1 20.15 8.98V13.97" />
      </g>
      <g data-part="lower">
        <path
          data-fill="solid"
          stroke="none"
          d="M13.97 20.15H8.98C5.1 20.15 3.85 18.9 3.85 15.02V10.03L4.451 9.429 14.571 19.549Z"
        />
        <path d="M13.97 20.15H8.98C5.1 20.15 3.85 18.9 3.85 15.02V10.03" />
      </g>
      <path data-part="slash" data-fill="ink" d="M4 4L20 20" />
    </AnimatedIcon>
  );
}
