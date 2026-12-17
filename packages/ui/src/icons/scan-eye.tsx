import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Scan eye, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ScanEyeIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="scan-eye">
      <g data-part="flash">
        <path d="M2.3 2.3 1 1M21.7 2.3 23 1M21.7 21.7 23 23M2.3 21.7 1 23" />
      </g>
      <g data-part="c1">
        <path d="M3 7.5v-2A2.5 2.5 0 0 1 5.5 3h2" />
      </g>
      <g data-part="c2">
        <path d="M16.5 3h2A2.5 2.5 0 0 1 21 5.5v2" />
      </g>
      <g data-part="c3">
        <path d="M21 16.5v2a2.5 2.5 0 0 1-2.5 2.5h-2" />
      </g>
      <g data-part="c4">
        <path d="M7.5 21h-2A2.5 2.5 0 0 1 3 18.5v-2" />
      </g>
      <g data-part="eye">
        <path data-fill="solid" d="M6 12s2.2-3.8 6-3.8 6 3.8 6 3.8-2.2 3.8-6 3.8-6-3.8-6-3.8z" />
        <g data-part="pupil">
          <circle data-fill="hole" cx="12" cy="12" r="1.3" />
        </g>
      </g>
      <g data-part="beam">
        <path d="M7.5 12h9" />
      </g>
    </AnimatedIcon>
  );
}

/** Scan eye 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ScanEyeIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="scan-eye-2">
      <g data-part="ripple">
        <circle cx="12" cy="12" r="9" />
      </g>
      <g data-part="scope">
        <path d="M17.4 4.8a9 9 0 0 1 0 14.4" />
        <path d="M6.6 4.8a9 9 0 0 0 0 14.4" />
        <g data-part="ticks">
          <path d="M12 2v2.5M12 19.5V22" />
        </g>
      </g>
      <g data-part="eye">
        <path data-fill="solid" d="M7 12s1.8-3.4 5-3.4 5 3.4 5 3.4-1.8 3.4-5 3.4-5-3.4-5-3.4z" />
        <g data-part="pupil">
          <circle data-fill="hole" cx="12" cy="12" r="1.2" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Scan eye 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ScanEyeIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="scan-eye-3">
      <g data-part="waves">
        <path d="M2.5 5.5a6 6 0 0 0 0 7M21.5 5.5a6 6 0 0 1 0 7" />
      </g>
      <g data-part="spark">
        <path d="M21 1.1v2.8M19.6 2.5h2.8" />
      </g>
      <g data-part="phone">
        <rect data-fill="solid" x="5" y="2" width="14" height="20" rx="3" />
        <path data-fill="cutout" d="M10.5 18.5h3" />
        <g data-part="eye">
          <path data-fill="hole" d="M8 11s1.5-3 4-3 4 3 4 3-1.5 3-4 3-4-3-4-3z" />
          <g data-part="pupil">
            <path data-fill="solid" d="M12 11h.01" />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}
