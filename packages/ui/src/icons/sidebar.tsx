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

/** Navigation rail. */
export function SidebarIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="sidebar-2">
      <g data-part="dock">
        <path
          data-fill="solid"
          d="M11.09 3.25H7.85C4.61 3.25 3.25 4.61 3.25 7.85V16.15C3.25 19.39 4.61 20.75 7.85 20.75H11.09Q12.98 20.75 12.98 18.86V5.14Q12.98 3.25 11.09 3.25Z"
        />
        <path d="M12.98 5.14Q12.98 3.25 14.87 3.25H16.15C19.39 3.25 20.75 4.61 20.75 7.85V16.15C20.75 19.39 19.39 20.75 16.15 20.75H14.87Q12.98 20.75 12.98 18.86" />
        <path strokeLinecap="butt" d="M10.97 3.25H14.99M10.97 20.75H14.99" />
        <circle data-part="profile" data-fill="hole" cx="8.09" cy="8.02" r="1.78" />
        <path data-part="menu" data-fill="cutout" d="M6.82 13.69h2.54M7.12 16.97h1.94" />
      </g>
    </AnimatedIcon>
  );
}

/** Side panel. */
export function SidebarIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="sidebar-3">
      <g data-part="browser">
        <path
          data-fill="solid"
          d="M6.94 3.22H17.06C20.151 3.22 21.45 4.519 21.45 7.61V16.39C21.45 19.481 20.151 20.78 17.06 20.78H6.94C3.849 20.78 2.55 19.481 2.55 16.39V7.61C2.55 4.519 3.849 3.22 6.94 3.22Z"
        />
        <path data-fill="cutout" strokeLinecap="butt" d="M2.55 9.68H21.45" />
        <path data-fill="cutout" strokeLinecap="butt" stroke="none" d="M1.54 9.68H2.84M21.16 9.68H22.46" />
        <g data-part="glide">
          <path data-part="tab" data-fill="cutout" d="M5.8 6.54H8.05" />
        </g>
        <g data-part="rail">
          <path data-fill="cutout" strokeLinecap="butt" d="M8.65 9.68V20.78" />
          <path data-fill="cutout" strokeLinecap="butt" stroke="none" d="M8.65 20.49V21.84" />
        </g>
        <path data-part="left" data-fill="cutout" d="M5.39 13.14h.32M5.39 17.12h.32" />
        <path data-part="right" data-fill="cutout" opacity="0" d="M18.29 13.14h.32M18.29 17.12h.32" />
      </g>
    </AnimatedIcon>
  );
}
