import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** User check, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function UserCheckIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="user-check">
      <g data-part="spark">
        <path d="M20.64 6.75L21.1 5.01" />
        <path d="M22.79 8.07L24.13 6.88" />
        <path d="M23.85 10.36L25.63 10.1" />
        <path d="M23.49 12.86L25.12 13.62" />
      </g>
      <g data-part="person">
        <g data-part="head">
          <circle data-fill="solid" cx="9" cy="7" r="3.5" />
        </g>
        <path data-fill="solid" d="M2.5 20.5V19A4.5 4.5 0 0 1 7 14.5h4a4.5 4.5 0 0 1 4.5 4.5v1.5" />
      </g>
      <g data-part="stamp">
        <path data-part="tick" pathLength="1" d="M16 11.3l2.2 2.2 4-4.6" />
      </g>
    </AnimatedIcon>
  );
}

/** User check 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function UserCheckIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="user-check-2">
      <g data-part="spark">
        <path d="M19.5 11.35L20.35 9.76" />
        <path d="M22.49 14.74L24.17 14.11" />
        <path d="M22.49 19.26L24.17 19.89" />
        <path d="M19.5 22.65L20.35 24.24" />
      </g>
      <g data-part="all">
        <g data-part="head">
          <circle data-fill="solid" cx="10" cy="6.75" r="3.5" />
        </g>
        <path data-fill="solid" d="M3 20.5a7 7 0 0 1 10-6.32a4.5 4.5 0 0 0 .67 6.32" />
        <g data-part="badge">
          <circle data-fill="knockout" cx="16.5" cy="17" r="4.5" />
          <path data-fill="cutout" data-part="tick" pathLength="1" d="M14.5 17.2l1.4 1.4 2.7-2.9" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** User check 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function UserCheckIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="user-check-3">
      <g data-part="whoosh">
        <path d="M-1 9h4M-2.5 12h6M-1 15h4" />
      </g>
      <g data-part="spark">
        <path d="M21.5 1.1v2.8M20.1 2.5h2.8" />
      </g>
      <g data-part="card">
        <rect data-fill="solid" x="2" y="4.5" width="20" height="15" rx="3" />
        <g data-part="mini">
          <g data-part="face">
            <circle data-fill="hole" cx="8" cy="9.2" r="1.4" />
          </g>
          <path data-fill="cutout" d="M4.75 16.5a3.25 3.25 0 0 1 6.5 0" />
        </g>
        <g data-part="stamp">
          <path data-fill="cutout" data-part="tick" pathLength="1" d="M14.2 12.2l1.8 1.8 3.2-3.6" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
