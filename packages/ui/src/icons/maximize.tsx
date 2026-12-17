import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Maximize, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function MaximizeIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="maximize">
      <g data-part="sparks">
        <path d="M23.31 0.69L25.08 -1.08" />
        <path d="M23.31 23.31L25.08 25.08" />
        <path d="M0.69 23.31L-1.08 25.08" />
        <path d="M0.69 0.69L-1.08 -1.08" />
      </g>
      <g data-part="tl">
        <path d="M8 3H5.5A2.5 2.5 0 0 0 3 5.5V8" />
      </g>
      <g data-part="tr">
        <path d="M16 3h2.5A2.5 2.5 0 0 1 21 5.5V8" />
      </g>
      <g data-part="br">
        <path d="M21 16v2.5a2.5 2.5 0 0 1-2.5 2.5H16" />
      </g>
      <g data-part="bl">
        <path d="M8 21H5.5A2.5 2.5 0 0 1 3 18.5V16" />
      </g>
      <g data-part="win">
        <rect data-fill="solid" x="8.5" y="8.5" width="7" height="7" rx="2" />
      </g>
    </AnimatedIcon>
  );
}

/** Maximize 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function MaximizeIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="maximize-2">
      <g data-part="flash">
        <path d="M22.8 2.2l1.7-1.7M24.3 6h2.2M19 .7v-2.2M1.2 18.3l-1.7 1.7M-.3 14.5h-2.2" />
      </g>
      <g data-part="stand">
        <path d="M12 17v3.5M8 20.5h8" />
      </g>
      <g data-part="screen">
        <rect data-fill="solid" x="2.5" y="3.5" width="19" height="13.5" rx="2.5" />
        <g data-part="c-tr">
          <path data-fill="cutout" d="M14 7h3.5v3.5" />
        </g>
        <g data-part="c-bl">
          <path data-fill="cutout" d="M10 13.5H6.5V10" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Maximize 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function MaximizeIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="maximize-3">
      <g data-part="frame">
        <rect x="5" y="5" width="14" height="14" rx="2.5" />
      </g>
      <g data-part="tr">
        <path data-fill="solid" d="M15 3h6v6" />
        <path d="M21 3l-7 7" />
      </g>
      <g data-part="bl">
        <path data-fill="solid" d="M9 21H3v-6" />
        <path d="M3 21l7-7" />
      </g>
    </AnimatedIcon>
  );
}
