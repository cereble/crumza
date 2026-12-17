import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Check, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function CheckIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="check">
      <g data-part="echo">
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      </g>
      <g data-part="burst">
        <path d="M20.63 3.37L21.90 2.10" />
        <path d="M20.63 20.63L21.90 21.90" />
        <path d="M3.37 20.63L2.10 21.90" />
        <path d="M3.37 3.37L2.10 2.10" />
      </g>
      <g data-part="box">
        <rect data-fill="solid" x="3.5" y="3.5" width="17" height="17" rx="5" />
      </g>
      <path data-fill="cutout" data-part="tick" pathLength="1" d="M8.1 12.3l2.7 2.7 5.1-5.6" />
    </AnimatedIcon>
  );
}

/** Check 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function CheckIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="check-2">
      <g data-part="burst">
        <path d="M16.13 2.02L17.13 -0.38" />
        <path d="M21.98 7.87L24.38 6.87" />
        <path d="M21.98 16.13L24.38 17.13" />
        <path d="M16.13 21.98L17.13 24.38" />
        <path d="M7.87 21.98L6.87 24.38" />
        <path d="M2.02 16.13L-0.38 17.13" />
        <path d="M2.02 7.87L-0.38 6.87" />
        <path d="M7.87 2.02L6.87 -0.38" />
      </g>
      <g data-part="coin">
        <path data-fill="solid" data-part="ring" pathLength="1" d="M12 3a9 9 0 1 1 0 18 9 9 0 1 1 0-18" />
      </g>
      <g data-part="tick">
        <path data-fill="cutout" d="M7.8 12.4l2.9 2.9 5.6-6.1" />
      </g>
    </AnimatedIcon>
  );
}

/** Check 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function CheckIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="check-3">
      <g data-part="pair">
        <path data-part="t1" pathLength="1" d="M2 12.5l4.5 4.5L17 6.5" />
        <path data-part="t2" pathLength="1" d="M12.5 16l1.5 1.5L22 9.5" />
      </g>
      <g data-part="s1">
        <path d="M18.2 2.3v2.6M16.9 3.6h2.6" />
      </g>
      <g data-part="s2">
        <path d="M22.76 7.65L23.33 5.52" />
        <path d="M23.61 8.3L25.52 7.2" />
        <path d="M23.75 9.36L25.88 9.93" />
      </g>
    </AnimatedIcon>
  );
}
