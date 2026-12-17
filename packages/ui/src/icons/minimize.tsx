import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Minimize, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function MinimizeIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="minimize">
      <g data-part="pinch">
        <path d="M1 1l2 2M23 1l-2 2M23 23l-2-2M1 23l2-2" />
      </g>
      <g data-part="tl">
        <path d="M8 3v2.5A2.5 2.5 0 0 1 5.5 8H3" />
      </g>
      <g data-part="tr">
        <path d="M16 3v2.5A2.5 2.5 0 0 0 18.5 8H21" />
      </g>
      <g data-part="br">
        <path d="M21 16h-2.5a2.5 2.5 0 0 0-2.5 2.5V21" />
      </g>
      <g data-part="bl">
        <path d="M3 16h2.5A2.5 2.5 0 0 1 8 18.5V21" />
      </g>
      <g data-part="core">
        <rect data-fill="solid" x="10" y="10" width="4" height="4" rx="1.2" />
      </g>
    </AnimatedIcon>
  );
}

/** Minimize 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function MinimizeIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="minimize-2">
      <g data-part="frame">
        <rect x="3" y="3.5" width="18" height="17" rx="3.5" />
      </g>
      <g data-part="puff">
        <path d="M7.5 11.14L6.21 9.61" />
        <path d="M12 9.5L12 7.5" />
        <path d="M16.5 11.14L17.79 9.61" />
      </g>
      <g data-part="bar">
        <path
          data-fill="solid"
          d="M9 13.5h6a1.5 0.5 0 0 1 1.5 0.5v2a1.5 0.5 0 0 1-1.5 0.5h-6a1.5 0.5 0 0 1-1.5-0.5v-2a1.5 0.5 0 0 1 1.5-0.5z"
        />
      </g>
    </AnimatedIcon>
  );
}

/** Minimize 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function MinimizeIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="minimize-3">
      <g data-part="frame">
        <path d="M21 10V6.5A2.5 2.5 0 0 0 18.5 4h-13A2.5 2.5 0 0 0 3 6.5v10A2.5 2.5 0 0 0 5.5 19h4" />
      </g>
      <g data-part="ptr">
        <path d="M6 7l4.5 4.5" />
        <path data-fill="solid" d="M10.5 7.5v4h-4" />
      </g>
      <g data-part="thud">
        <path d="M23.89 20.29L25.68 20.13" />
        <path d="M23.2 22.2L24.47 23.47" />
        <path d="M21.29 22.89L21.13 24.68" />
      </g>
      <g data-part="mini">
        <rect data-fill="solid" x="13.5" y="14" width="8" height="6.5" rx="1.8" />
      </g>
    </AnimatedIcon>
  );
}
