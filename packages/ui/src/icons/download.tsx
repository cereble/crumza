import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Download, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function DownloadIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="download">
      <g data-part="speed">
        <path d="M7.6 1.5v3.5M16.4 2.5v3" />
      </g>
      <g data-part="arrow">
        <path d="M12 3.5V15" />
        <path data-fill="solid" d="M7.5 10.5 12 15l4.5-4.5" />
      </g>
      <g data-part="tray">
        <path d="M4 15.5v2a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3v-2" />
      </g>
      <g data-part="splash">
        <path d="M9 17.2l-1.6-2M15 17.2l1.6-2" />
      </g>
    </AnimatedIcon>
  );
}

/** Download 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function DownloadIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="download-2">
      <g data-part="rain">
        <path d="M8 15.5v3M16 15.5v3" />
      </g>
      <g data-part="splash">
        <path d="M8.5 22.2l-2.2-1.3M15.5 22.2l2.2-1.3" />
      </g>
      <g data-part="arrow">
        <path d="M12 11v10" />
        <path data-fill="solid" d="M8.5 17.5 12 21l3.5-3.5" />
      </g>
      <g data-part="cloud">
        <path data-fill="solid" d="M7 13.5a3.5 3.5 0 0 1-.35-6.98 4.6 4.6 0 0 1 8.85-.82A3.97 3.97 0 0 1 17 13.5" />
      </g>
    </AnimatedIcon>
  );
}

/** Download 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function DownloadIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="download-3">
      <g data-part="sparks">
        <path d="M5.5 19l-2.2-1.6M18.5 19l2.2-1.6M3.5 21.5H1M20.5 21.5H23" />
      </g>
      <g data-part="jump">
        <g data-part="arrow">
          <path d="M12 3.5v12" />
          <path data-fill="solid" d="M7 10.5l5 5 5-5" />
        </g>
      </g>
      <g data-part="line">
        <path d="M5 20.5h14" />
      </g>
    </AnimatedIcon>
  );
}
