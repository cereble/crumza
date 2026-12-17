import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Battery, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function BatteryIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="battery">
      <g data-part="battery">
        <rect data-fill="solid" x="2.5" y="7" width="17" height="10" rx="2.5" />
        <path d="M22 10.5v3" />
        <g data-part="cell-1">
          <path data-fill="cutout" d="M6 10.5v3" />
        </g>
        <g data-part="cell-2">
          <path data-fill="cutout" d="M9.5 10.5v3" />
        </g>
        <g data-part="cell-3">
          <path data-fill="cutout" d="M13 10.5v3" />
        </g>
        <g data-part="cell-4">
          <path data-fill="cutout" d="M16.5 10.5v3" />
        </g>
      </g>
      <g data-part="bolt">
        <path data-fill="knockout" d="M12.5 4.5 9 12h4l-1.5 7.5 5-9h-4z" />
      </g>
    </AnimatedIcon>
  );
}

/** Battery 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function BatteryIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="battery-2">
      <g data-part="zap">
        <path d="M13.6 -5 10.2 -0.6h3.6l-2.6 3.8" />
      </g>
      <g data-part="sparks">
        <path d="M18.06 8.76L20.19 7.26" />
        <path d="M19.4 13L22 13" />
        <path d="M18.06 17.24L20.19 18.74" />
        <path d="M5.94 17.24L3.81 18.74" />
        <path d="M4.6 13L2 13" />
        <path d="M5.94 8.76L3.81 7.26" />
      </g>
      <g data-part="cell">
        <path d="M10 3h4" />
        <rect data-fill="solid" x="7" y="5" width="10" height="16" rx="2.8" />
        <g data-part="b1">
          <path data-fill="cutout" d="M10.3 17.5h3.4" />
        </g>
        <g data-part="b2">
          <path data-fill="cutout" d="M10.3 14h3.4" />
        </g>
        <g data-part="b3">
          <path data-fill="cutout" d="M10.3 10.5h3.4" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Battery 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function BatteryIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="battery-3">
      <g data-part="arc-a">
        <path d="M4 1.5l1.3 1.6-1.9.5 1.3 1.6" />
      </g>
      <g data-part="arc-b">
        <path d="M19.5 18.8l1.3 1.6-1.9.5 1.3 1.6" />
      </g>
      <g data-part="roll">
        <rect data-fill="solid" x="2.5" y="7" width="17" height="10" rx="3" />
        <path d="M22 10.5v3" />
        <g data-part="volt">
          <path data-fill="cutout" d="M11.6 9 9 12.3h4l-2.6 3.3" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
