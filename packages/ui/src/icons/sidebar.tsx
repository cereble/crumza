import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Sidebar, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function SidebarIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="sidebar">
      <g data-part="win">
        <rect x="2" y="3.5" width="20" height="17" rx="3" />
        <g data-part="pg1">
          <rect x="13" y="8" width="5.5" height="8" rx="1.5" />
        </g>
        <g data-part="pg2">
          <path d="M13 9h5.5M13 12h5.5M13 15h3" />
        </g>
        <g data-part="pg3">
          <path d="M13.5 15.5v-3M15.75 15.5v-7M18 15.5v-4.5" />
        </g>
        <path data-fill="solid" d="M9.5 3.5H5a3 3 0 0 0-3 3v11a3 3 0 0 0 3 3h4.5z" />
        <g data-part="i1">
          <path data-fill="cutout" d="M5 8.5h1.5" />
        </g>
        <g data-part="i2">
          <path data-fill="cutout" d="M5 12h1.5" />
        </g>
        <g data-part="i3">
          <path data-fill="cutout" d="M5 15.5h1.5" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Sidebar 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function SidebarIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="sidebar-2">
      <g data-part="win">
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path data-fill="solid" d="M12.5 3H6a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h6.5z" />
        <g data-part="ring">
          <circle data-fill="cutout" cx="7.75" cy="8.25" r="1.75" />
        </g>
        <g data-part="n1">
          <path data-fill="cutout" d="M6 13.5h3.5" />
        </g>
        <g data-part="n2">
          <path data-fill="cutout" d="M6 17h3.5" />
        </g>
        <g data-part="me">
          <circle data-fill="hole" cx="7.75" cy="8.25" r="1.75" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Sidebar 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function SidebarIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="sidebar-3">
      <g data-part="win">
        <rect data-fill="solid" x="3" y="3" width="18" height="18" rx="3" />
        <path data-fill="cutout" d="M4 9h16" />
        <g data-part="logo">
          <path data-fill="cutout" d="M6 6h.01" />
        </g>
        <g data-part="rail">
          <path data-fill="cutout" d="M9 9v11" />
        </g>
        <g data-part="lab1">
          <path data-fill="cutout" d="M9 13h3" />
        </g>
        <g data-part="lab2">
          <path data-fill="cutout" d="M9 17h2" />
        </g>
        <g data-part="d1">
          <path data-fill="cutout" d="M6 13h.01" />
        </g>
        <g data-part="d2">
          <path data-fill="cutout" d="M6 17h.01" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
