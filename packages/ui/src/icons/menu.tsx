import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Menu, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function MenuIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="menu">
      <g data-part="top">
        <path d="M4 6h16" />
      </g>
      <g data-part="mid">
        <path d="M4 12h16" />
      </g>
      <g data-part="bot">
        <path d="M4 18h16" />
      </g>
    </AnimatedIcon>
  );
}

/** Menu 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function MenuIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="menu-2">
      <g data-part="top">
        <path d="M4 6L20 6" />
      </g>
      <g data-part="mid">
        <path d="M4 12L15 12" />
      </g>
      <g data-part="bot">
        <path d="M4 18L10 18" />
      </g>
    </AnimatedIcon>
  );
}

/** Menu 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function MenuIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="menu-3">
      <g data-part="crumbs">
        <path d="M21.4 12L23.4 12" />
        <path d="M20.8 9.6L22.4 8.4" />
        <path d="M20.8 14.4L22.4 15.6" />
      </g>
      <g data-part="top">
        <path d="M4 8.5L20 8.5" />
      </g>
      <g data-part="bot">
        <path d="M4 15.5L14 15.5" />
      </g>
    </AnimatedIcon>
  );
}
