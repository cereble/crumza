import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Menu. */
export function MenuIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="menu">
      <g data-part="north">
        <path data-fill="ink" d="M3.35 6H15.85" />
      </g>
      <g data-part="spine">
        <path data-fill="ink" d="M3.35 12H20.65" />
      </g>
      <g data-part="south">
        <path data-fill="ink" d="M8.15 18H20.65" />
      </g>
    </AnimatedIcon>
  );
}
