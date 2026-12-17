import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Fingerprint, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function FingerprintIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="fingerprint">
      <g data-part="ripple">
        <path d="M1.5 14v-3a10.5 10.5 0 0 1 21 0v3" />
      </g>
      <g data-part="print">
        <path data-part="core" pathLength="1" d="M12 11v3.5c0 2-.4 3.8-1.2 5.5" />
        <path data-part="mid" pathLength="1" d="M8 16.5V11a4 4 0 0 1 8 0v3c0 2-.3 3.8-1 5.5" />
        <path data-part="out-a" pathLength="1" d="M4 15.5V11a8 8 0 0 1 12-6.93" />
        <path data-part="out-b" pathLength="1" d="M18.93 7A8 8 0 0 1 20 11v3.5c0 1.3-.1 2.5-.4 3.8" />
      </g>
    </AnimatedIcon>
  );
}

/** Fingerprint 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function FingerprintIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="fingerprint-2">
      <g data-part="out">
        <path d="M11 18.5A7.5 7.5 0 0 1 3.95 8.43" />
        <path d="M5.98 5.43A7.5 7.5 0 0 1 18.5 11" />
      </g>
      <g data-part="mid">
        <path d="M10.31 14.94A4 4 0 1 1 14.98 11.35" />
      </g>
      <g data-part="core">
        <path d="M11 9.8v2.4" />
      </g>
      <g data-part="burst">
        <path d="M22.35 14.7L23.91 13.8" />
        <path d="M23.05 18.23L24.84 18.47" />
        <path d="M21.46 21.46L22.73 22.73" />
        <path d="M18.23 23.05L18.47 24.84" />
        <path d="M14.7 22.35L13.8 23.91" />
      </g>
      <g data-part="badge">
        <circle data-fill="solid" cx="17.5" cy="17.5" r="4" />
        <path data-fill="cutout" data-part="tick" pathLength="1" d="M15.7 17.6l1.3 1.3 2.4-2.6" />
      </g>
    </AnimatedIcon>
  );
}

/** Fingerprint 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function FingerprintIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="fingerprint-3">
      <g data-part="frame">
        <path d="M2 6.5v-2A2.5 2.5 0 0 1 4.5 2h2" />
        <path d="M17.5 2h2A2.5 2.5 0 0 1 22 4.5v2" />
        <path d="M22 17.5v2a2.5 2.5 0 0 1-2.5 2.5h-2" />
        <path d="M6.5 22h-2A2.5 2.5 0 0 1 2 19.5v-2" />
      </g>
      <g data-part="echo">
        <path d="M6 12.5v-1a6 6 0 0 1 12 0v1a6 6 0 0 1-12 0z" />
      </g>
      <g data-part="tip">
        <path data-fill="solid" d="M6 12.5v-1a6 6 0 0 1 12 0v1a6 6 0 0 1-12 0z" />
        <path data-fill="cutout" data-part="arch" pathLength="1" d="M9 14.5v-3a3 3 0 0 1 6 0v3" />
        <path data-fill="cutout" data-part="whorl" pathLength="1" d="M12 11.5v3.5" />
      </g>
      <g data-part="bar">
        <path d="M3.5 12h17" />
      </g>
    </AnimatedIcon>
  );
}
