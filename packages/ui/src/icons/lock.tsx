import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Lock, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function LockIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="lock">
      <g data-part="shackle">
        <path d="M8 10.25V7.5a4 4 0 0 1 8 0v2.75" />
      </g>
      <g data-part="body">
        <rect data-fill="solid" x="4.5" y="10.25" width="15" height="10.25" rx="3" />
        <g data-part="keyhole">
          <path data-fill="cutout" d="M12 14v2.75" />
        </g>
      </g>
      <g data-part="click">
        <path d="M5.4 7.2 3.9 5.7M18.6 7.2l1.5-1.5M12 3V1.2" />
      </g>
    </AnimatedIcon>
  );
}
