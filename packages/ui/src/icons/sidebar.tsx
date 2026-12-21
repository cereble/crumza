import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Sidebar. */
export function SidebarIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="sidebar">
      <g data-part="frame">
        <path
          data-fill="solid"
          d="M6.71 3.6H17.29C20.162 3.6 21.37 4.808 21.37 7.68V16.32C21.37 19.192 20.162 20.4 17.29 20.4H6.71C3.838 20.4 2.63 19.192 2.63 16.32V7.68C2.63 4.808 3.838 3.6 6.71 3.6Z"
        />
        <g data-part="drawer">
          <path data-fill="cutout" strokeLinecap="butt" d="M9.64 3.6V20.4" />
          <path data-fill="cutout" strokeLinecap="butt" stroke="none" d="M9.64 2.53V3.95M9.64 20.05V21.47" />
        </g>
        <path data-part="items" data-fill="cutout" d="M5.82 8.24h.64M5.82 11.88h.64M5.82 15.52h.64" />
        <path data-part="top" data-fill="cutout" opacity="0" d="M9.7 8.24h2.85" />
        <path data-part="middle" data-fill="cutout" opacity="0" d="M9.7 11.88h1.65" />
        <path data-part="bottom" data-fill="cutout" opacity="0" d="M9.7 15.52h2.22" />
      </g>
    </AnimatedIcon>
  );
}
