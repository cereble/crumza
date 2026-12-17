import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Copy, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function CopyIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="copy">
      <g data-part="back">
        <path d="M4 16a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2" />
      </g>
      <g data-part="front">
        <rect data-fill="solid" x="8" y="8" width="14" height="14" rx="2" />
        <path data-fill="cutout" data-part="tick" pathLength="1" d="M11.6 15.2l2.3 2.3 4.6-4.9" />
      </g>
      <g data-part="spark">
        <path d="M4 18.8v3.4M2.3 20.5h3.4" />
      </g>
    </AnimatedIcon>
  );
}

/** Copy 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function CopyIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="copy-2">
      <g data-part="board">
        <rect data-fill="solid" x="5" y="4.5" width="14" height="16.5" rx="2.5" />
        <path data-fill="cutout" data-part="l1" pathLength="1" d="M9 11.5h6" />
        <path data-fill="cutout" data-part="l2" pathLength="1" d="M9 15.5h3.5" />
      </g>
      <g data-part="clip">
        <rect data-fill="knockout" x="9" y="2.5" width="6" height="4" rx="1.3" />
      </g>
      <g data-part="spark">
        <path d="M20.5 1.5v2.6M19.2 2.8h2.6" />
      </g>
    </AnimatedIcon>
  );
}

/** Copy 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function CopyIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="copy-3">
      <g data-part="back">
        <path d="M4.5 15.5v-10a2 2 0 0 1 2-2h8" />
      </g>
      <g data-part="front">
        <rect data-fill="solid" x="8.5" y="7.5" width="12" height="14" rx="2" />
        <path data-fill="cutout" data-part="l1" pathLength="1" d="M11.5 12h6" />
        <path data-fill="cutout" data-part="l2" pathLength="1" d="M11.5 15h6" />
        <path data-fill="cutout" data-part="l3" pathLength="1" d="M11.5 18h3.5" />
      </g>
      <g data-part="sparks">
        <path d="M21.24 5.62L21.59 3.65" />
        <path d="M22.07 6.1L23.6 4.81" />
        <path d="M22.4 7L24.4 7" />
      </g>
    </AnimatedIcon>
  );
}
