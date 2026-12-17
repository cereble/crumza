import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Pipette, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function PipetteIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="pipette">
      <g data-part="ripple">
        <circle cx="2.2" cy="21.8" r="2" />
      </g>
      <g data-part="drop">
        <circle data-fill="solid" cx="3" cy="21" r="1.1" />
      </g>
      <g data-part="pip">
        <path data-fill="solid" d="M12.03 8.79L6.02 14.8L4.43 19.57L9.2 17.98L15.21 11.97" />
        <g data-part="ink">
          <path data-fill="cutout" d="M11.85 12.15L6.9 17.1" />
        </g>
        <path d="M10.79 6.84L17.16 13.21" />
        <g data-part="bulb">
          <path data-fill="solid" d="M12.56 7.9L15.74 4.72A2.5 2.5 0 0 1 19.28 8.26L16.1 11.44" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Pipette 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function PipetteIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="pipette-2">
      <g data-part="splash">
        <path d="M10.7 23.25L8.88 22.2" />
        <path d="M12 22.5L12 20.4" />
        <path d="M13.3 23.25L15.12 22.2" />
      </g>
      <g data-part="dropper">
        <g data-part="bulb">
          <path data-fill="solid" d="M9 7.5V4.5a3 3 0 0 1 6 0v3" />
        </g>
        <path d="M7.5 8h9" />
        <path data-fill="solid" d="M9.5 8.5V13l2.5 3 2.5-3V8.5" />
      </g>
      <g data-part="drop">
        <path data-fill="solid" d="M12 18.3c1 1.2 1.6 2 1.6 2.7a1.6 1.6 0 0 1-3.2 0c0-.7.6-1.5 1.6-2.7z" />
      </g>
    </AnimatedIcon>
  );
}

/** Pipette 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function PipetteIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="pipette-3">
      <g data-part="spark">
        <path d="M5 8.7v2.6M3.7 10h2.6" />
        <path d="M8.5 4.5v2M7.5 5.5h2" />
      </g>
      <g data-part="sw1">
        <rect data-fill="solid" x="2.75" y="17" width="4.5" height="4.5" rx="1.2" />
      </g>
      <g data-part="sw2">
        <rect data-fill="solid" x="9.75" y="17" width="4.5" height="4.5" rx="1.2" />
      </g>
      <g data-part="sw3">
        <rect data-fill="solid" x="16.75" y="17" width="4.5" height="4.5" rx="1.2" />
      </g>
      <g data-part="pip">
        <path data-fill="solid" d="M14.77 5.71L12.27 10.04L12 14.5L15.73 12.04L18.23 7.71" />
        <path d="M13.72 4.52L19.78 8.02" />
        <g data-part="bulb">
          <path data-fill="solid" d="M15.05 4.71L16.05 2.98A2.25 2.25 0 0 1 19.95 5.23L18.95 6.96" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
