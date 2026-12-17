import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Share, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ShareIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="share">
      <path data-part="link-1" pathLength="1" d="M8.6 10.5 15.4 6.5" />
      <path data-part="link-2" pathLength="1" d="M8.6 13.5 15.4 17.5" />
      <g data-part="hub">
        <circle data-fill="solid" cx="6" cy="12" r="3" />
      </g>
      <g data-part="node-1">
        <circle data-fill="solid" cx="18" cy="5" r="3" />
      </g>
      <g data-part="node-2">
        <circle data-fill="solid" cx="18" cy="19" r="3" />
      </g>
    </AnimatedIcon>
  );
}

/** Share 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ShareIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="share-2">
      <g data-part="tray">
        <path data-fill="solid" d="M8 9.5H6.5a2 2 0 0 0-2 2V19a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-7.5a2 2 0 0 0-2-2H16" />
      </g>
      <g data-part="arrow">
        <path d="M12 2.5v7" />
        <path data-fill="cutout" d="M12 9.5v4" />
        <path d="M8.5 6l3.5-3.5L15.5 6" />
      </g>
      <g data-part="sparks">
        <path d="M11.23 0.58L9.94 -0.95" />
        <path d="M12 0.3L12 -1.7" />
        <path d="M12.77 0.58L14.06 -0.95" />
      </g>
    </AnimatedIcon>
  );
}

/** Share 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ShareIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="share-3">
      <g data-part="flare">
        <path d="M21.5 1.1L21.5 -1.3" />
        <path d="M22.49 1.51L24.19 -0.19" />
        <path d="M22.9 2.5L25.3 2.5" />
      </g>
      <g data-part="box">
        <path data-fill="solid" d="M11 6H7a2.5 2.5 0 0 0-2.5 2.5V17A2.5 2.5 0 0 0 7 19.5h8.5A2.5 2.5 0 0 0 18 17v-4" />
      </g>
      <g data-part="dart">
        <path d="M10.5 13.5 19.5 4.5" />
        <path data-fill="solid" d="M13.5 4.5h6v6" />
      </g>
    </AnimatedIcon>
  );
}
