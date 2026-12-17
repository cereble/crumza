import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Scan face, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ScanFaceIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="scan-face">
      <g data-part="frame">
        <path d="M3 7.5V6a3 3 0 0 1 3-3h1.5M16.5 3H18a3 3 0 0 1 3 3v1.5M21 16.5V18a3 3 0 0 1-3 3h-1.5M7.5 21H6a3 3 0 0 1-3-3v-1.5" />
      </g>
      <g data-part="face">
        <g data-part="eyes">
          <path d="M9 8.5V10M15 8.5V10" />
        </g>
        <path data-part="smile" pathLength="1" d="M8.5 14a4.5 4.5 0 0 0 7 0" />
      </g>
      <g data-part="beam">
        <path d="M4.5 12h15" />
      </g>
    </AnimatedIcon>
  );
}

/** Scan face 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ScanFaceIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="scan-face-2">
      <g data-part="lock">
        <path d="M1.5 6.5V4A2.5 2.5 0 0 1 4 1.5M20 1.5A2.5 2.5 0 0 1 22.5 4v2.5M22.5 17.5V20a2.5 2.5 0 0 1-2.5 2.5M4 22.5A2.5 2.5 0 0 1 1.5 20v-2.5" />
      </g>
      <g data-part="spark">
        <path d="M21 2.2v2.6M19.7 3.5h2.6" />
        <path d="M3 18v2M2 19h2" />
      </g>
      <g data-part="phone">
        <rect data-fill="solid" x="6" y="2" width="12" height="20" rx="3" />
        <path data-fill="cutout" d="M11 18.5h2" />
        <g data-part="look">
          <g data-part="eyes">
            <path data-fill="cutout" d="M10 8v1.5M14 8v1.5" />
          </g>
          <path data-fill="cutout" data-part="smile" pathLength="1" d="M9.5 12.5a3.2 3.2 0 0 0 5 0" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Scan face 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ScanFaceIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="scan-face-3">
      <g data-part="ok">
        <path d="M21.5 1.8v2.4M20.3 3h2.4" />
        <path d="M2.5 19.5v2M1.5 20.5h2" />
      </g>
      <g data-part="ring">
        <path d="M20.93 15.25A9.5 9.5 0 0 1 15.25 20.93" />
        <path d="M8.75 20.93A9.5 9.5 0 0 1 3.07 15.25" />
        <path d="M3.07 8.75A9.5 9.5 0 0 1 8.75 3.07" />
        <path d="M15.25 3.07A9.5 9.5 0 0 1 20.93 8.75" />
      </g>
      <g data-part="head">
        <circle data-fill="solid" cx="12" cy="12" r="5.5" />
        <g data-part="eyes">
          <path data-fill="cutout" d="M10 10v1.25M14 10v1.25" />
        </g>
        <path data-fill="cutout" d="M9.75 13.5a3 3 0 0 0 4.5 0" />
      </g>
    </AnimatedIcon>
  );
}
