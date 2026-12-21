import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Staggered menu. */
export function StaggeredMenuIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="staggered-menu">
      <path data-part="rail" data-fill="ink" d="M3.5 6.85C8.6 6.63 15.4 6.63 20.5 6.85" />
      <path data-part="page" data-fill="ink" d="M3.5 12.85C7 12.69 11.5 12.69 15 12.85" />
      <path data-part="link" data-fill="ink" d="M3.5 18.85C5.42 18.73 7.9 18.73 10 18.85" />
    </AnimatedIcon>
  );
}
