import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Minus. */
export function MinusIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="minus">
      <g data-part="operator">
        <path data-part="rest" data-fill="ink" d="M4 12H20" />
        <path data-part="core" opacity="0" data-fill="ink" d="M7.6 12H16.4" />
        <path opacity="0" data-part="left" data-fill="ink" d="M7.6 12H4" />
        <path opacity="0" data-part="right" data-fill="ink" d="M16.4 12H20" />
      </g>
      <g data-part="one" opacity="0">
        <path data-fill="ink" d="M14.81 8.15C15.84 7.51 16.66 6.84 17.43 6.12C17.98 5.6 18.36 5.77 18.36 6.53V18.1" />
        <path data-fill="ink" d="M15.68 18.1H21.04" />
      </g>
    </AnimatedIcon>
  );
}
