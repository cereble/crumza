import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Wi-Fi, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function WifiIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="wifi">
      <g data-part="dot">
        <path d="M12 19h.01" />
      </g>
      <g data-part="arc-1">
        <path d="M8.5 15.5a5 5 0 0 1 7 0" />
      </g>
      <g data-part="arc-2">
        <path d="M5.5 12.2a9 9 0 0 1 13 0" />
      </g>
      <g data-part="arc-3">
        <path d="M2.5 9a13.5 13.5 0 0 1 19 0" />
      </g>
    </AnimatedIcon>
  );
}

/** Wi-Fi 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function WifiIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="wifi-2">
      <g data-part="ripple">
        <circle cx="12" cy="12" r="3" />
      </g>
      <g data-part="all">
        <g data-part="inner">
          <path d="M8.5 8.5a5 5 0 0 0 0 7" />
          <path d="M15.5 8.5a5 5 0 0 1 0 7" />
        </g>
        <g data-part="outer">
          <path d="M5.6 5.6a9 9 0 0 0 0 12.8" />
          <path d="M18.4 5.6a9 9 0 0 1 0 12.8" />
        </g>
        <g data-part="dot">
          <circle data-fill="solid" cx="12" cy="12" r="1.4" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Wi-Fi 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function WifiIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="wifi-3">
      <g data-part="thud">
        <path d="M2.5 22h-1.8M21.5 22h1.8" />
      </g>
      <g data-part="jump">
        <g data-part="body">
          <g data-part="a2">
            <path d="M6.4 6.3a8 8 0 0 1 11.2 0" />
          </g>
          <g data-part="a1">
            <path d="M9.2 9.1a4 4 0 0 1 5.6 0" />
          </g>
          <path d="M12 14.5v-3" />
          <rect data-fill="solid" x="3" y="14.5" width="18" height="6" rx="2.2" />
          <path d="M6.5 20.5v1.2M17.5 20.5v1.2" />
          <path data-fill="cutout" d="M14.5 17.5h2.5" />
          <g data-part="led-1">
            <path data-fill="cutout" d="M7 17.5h.01" />
          </g>
          <g data-part="led-2">
            <path data-fill="cutout" d="M10.5 17.5h.01" />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}
