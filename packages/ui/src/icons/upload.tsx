import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Upload, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function UploadIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="upload">
      <g data-part="tray">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      </g>
      <g data-part="speed">
        <path d="M8.5 16.5v2M15.5 16.5v2" />
      </g>
      <g data-part="arrow">
        <path d="M12 15V3" />
        <path data-fill="solid" d="M7 8l5-5 5 5" />
      </g>
    </AnimatedIcon>
  );
}

/** Upload 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function UploadIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="upload-2">
      <g data-part="puffs">
        <circle data-fill="solid" cx="9.3" cy="22" r="0.9" />
        <circle data-fill="solid" cx="14.7" cy="22" r="0.9" />
        <circle data-fill="solid" cx="12" cy="23" r="1.1" />
      </g>
      <g data-part="arrow">
        <path d="M12 21.5v-8" />
        <path data-fill="solid" d="M8.5 17 12 13.5l3.5 3.5" />
      </g>
      <g data-part="cloud">
        <path data-fill="solid" d="M8.1 11.5a3 3 0 0 1-.3-5.98 4 4 0 0 1 7.7-.72A3.36 3.36 0 0 1 16 11.5z" />
      </g>
    </AnimatedIcon>
  );
}

/** Upload 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function UploadIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="upload-3">
      <g data-part="steam">
        <path d="M6.5 7 5 5.2M17.5 7 19 5.2M3.5 10.5H1.4M20.5 10.5h2.1" />
      </g>
      <g data-part="fly">
        <g data-part="arrow">
          <path d="M12 15V3.5" />
          <path data-fill="solid" d="M8.5 7 12 3.5 15.5 7" />
        </g>
      </g>
      <g data-part="box">
        <path
          data-fill="solid"
          d="M8.5 10H7a2.5 2.5 0 0 0-2.5 2.5v6A2.5 2.5 0 0 0 7 21h10a2.5 2.5 0 0 0 2.5-2.5v-6A2.5 2.5 0 0 0 17 10h-1.5"
        />
      </g>
    </AnimatedIcon>
  );
}
