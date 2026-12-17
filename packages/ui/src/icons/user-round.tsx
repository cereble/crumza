import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** User round, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function UserRoundIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="user-round">
      <g data-part="head">
        <circle data-fill="solid" cx="12" cy="8" r="4.5" />
      </g>
      <g data-part="body">
        <path data-fill="solid" d="M4 21a8 8 0 0 1 16 0" />
      </g>
      <g data-part="wave">
        <path d="M19 4.2l1.6-1.2M19.6 7.6h2" />
      </g>
    </AnimatedIcon>
  );
}

/** User round 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function UserRoundIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="user-round-2">
      <g data-part="flash">
        <path d="M20.84 3.16L22.25 1.75" />
        <path d="M20.84 20.84L22.25 22.25" />
        <path d="M3.16 20.84L1.75 22.25" />
        <path d="M3.16 3.16L1.75 1.75" />
      </g>
      <g data-part="frame">
        <rect data-fill="solid" x="3" y="3" width="18" height="18" rx="5" />
        <g data-part="sitter">
          <circle data-fill="hole" cx="12" cy="10" r="3" />
          <path data-fill="cutout" d="M7 20.4a5 5 0 0 1 10 0" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** User round 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function UserRoundIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="user-round-3">
      <g data-part="person">
        <g data-part="body">
          <path data-fill="solid" d="M2.5 21a7 7 0 0 1 14 0" />
        </g>
        <g data-part="head">
          <circle data-fill="solid" cx="9.5" cy="7.5" r="4" />
        </g>
      </g>
      <path data-part="tick" pathLength="1" d="M16 11.2l2.2 2.2 3.8-4.4" />
      <g data-part="burst">
        <path d="M16.8 7.19L15.9 5.63" />
        <path d="M21.2 7.19L22.1 5.63" />
        <path d="M23.4 11L25.2 11" />
        <path d="M21.2 14.81L22.1 16.37" />
        <path d="M16.8 14.81L15.9 16.37" />
      </g>
    </AnimatedIcon>
  );
}
