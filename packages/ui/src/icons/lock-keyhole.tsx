import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Lock keyhole, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function LockKeyholeIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="lock-keyhole">
      <g data-part="lock">
        <g data-part="shackle">
          <path d="M7.5 10V7a4.5 4.5 0 0 1 9 0v3" />
        </g>
        <rect data-fill="solid" x="3.5" y="10" width="17" height="11.5" rx="3" />
        <g data-part="glow">
          <path
            data-fill="cutout"
            d="M15.8 13.48L17.3 12.68M16.3 15.5L18 15.5M15.8 17.52L17.3 18.32M8.2 17.52L6.7 18.32M7.7 15.5L6 15.5M8.2 13.48L6.7 12.68"
          />
        </g>
        <g data-part="keyhole">
          <circle data-fill="hole" cx="12" cy="14.25" r="1.75" />
          <path data-fill="cutout" d="M12 16v2.25" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Lock keyhole 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function LockKeyholeIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="lock-keyhole-2">
      <g data-part="trail-l">
        <path d="M3.5 12a10 10 0 0 0 1.5 6" />
      </g>
      <g data-part="trail-r">
        <path d="M20.5 12a10 10 0 0 1-1.5 6" />
      </g>
      <g data-part="lock">
        <path d="M8.5 8.4V6.5a3.5 3.5 0 0 1 7 0v1.9" />
        <circle data-fill="solid" cx="12" cy="14.5" r="7" />
        <g data-part="keyhole">
          <circle data-fill="hole" cx="12" cy="13.25" r="1.75" />
          <path data-fill="cutout" d="M12 15v2.5" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Lock keyhole 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function LockKeyholeIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="lock-keyhole-3">
      <g data-part="click-1">
        <path d="M1.13 9.29L-0.61 8.86" />
        <path d="M2.3 6.4L0.74 5.5" />
        <path d="M4.22 3.94L2.97 2.65" />
      </g>
      <g data-part="click-2">
        <path d="M19.78 3.94L21.03 2.65" />
        <path d="M21.7 6.4L23.26 5.5" />
        <path d="M22.87 9.29L24.61 8.86" />
      </g>
      <g data-part="click-3">
        <path d="M16.2 22.38L16.87 24.05" />
        <path d="M12 23.2L12 25" />
        <path d="M7.8 22.38L7.13 24.05" />
      </g>
      <g data-part="ripple">
        <circle cx="12" cy="12" r="9.5" />
      </g>
      <g data-part="plate">
        <circle data-fill="solid" cx="12" cy="12" r="9.5" />
        <g data-part="keyhole">
          <path data-fill="hole" d="M12 6.5a3 3 0 0 1 1.72 5.46l1.28 5.04H9l1.28-5.04A3 3 0 0 1 12 6.5z" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
