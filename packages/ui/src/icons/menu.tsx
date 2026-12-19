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

/** Staggered menu. */
export function MenuIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="menu-2">
      <path data-part="rail" data-fill="ink" d="M3.5 6.85C8.6 6.63 15.4 6.63 20.5 6.85" />
      <path data-part="page" data-fill="ink" d="M3.5 12.85C7 12.69 11.5 12.69 15 12.85" />
      <path data-part="link" data-fill="ink" d="M3.5 18.85C5.42 18.73 7.9 18.73 10 18.85" />
    </AnimatedIcon>
  );
}

/** Compact menu. */
export function MenuIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="menu-3">
      <g data-part="bar">
        <path data-fill="ink" d="M4.4 8.19Q12 7.74 19.6 8.19" />
      </g>
      <g data-part="heel">
        <path data-fill="ink" d="M4.4 15.965Q7.45 15.82 10.5 15.82" />
      </g>
      <g data-part="point">
        <path data-fill="ink" d="M10.5 15.82Q13.55 15.82 16.6 15.965" />
      </g>
    </AnimatedIcon>
  );
}
