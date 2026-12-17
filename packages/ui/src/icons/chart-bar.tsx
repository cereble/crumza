import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Chart bar, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ChartBarIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="chart-bar">
      <g data-part="spark">
        <path d="M17.2 1.36L15.91 -0.18" />
        <path d="M19 0.7L19 -1.3" />
        <path d="M20.8 1.36L22.09 -0.18" />
      </g>
      <g data-part="b1">
        <rect data-fill="solid" x="3" y="13.5" width="4" height="7" rx="1" />
      </g>
      <g data-part="b2">
        <rect data-fill="solid" x="10" y="9" width="4" height="11.5" rx="1" />
      </g>
      <g data-part="b3">
        <rect data-fill="solid" x="17" y="3.5" width="4" height="17" rx="1" />
      </g>
    </AnimatedIcon>
  );
}

/** Chart bar 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ChartBarIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="chart-bar-2">
      <g data-part="h1">
        <path d="M1.92 7.45L0.19 8.45" />
        <path d="M1.92 5.05L0.19 4.05" />
      </g>
      <g data-part="h2">
        <path d="M1.92 13.2L0.19 14.2" />
        <path d="M1.92 10.8L0.19 9.8" />
      </g>
      <g data-part="h3">
        <path d="M1.92 18.95L0.19 19.95" />
        <path d="M1.92 16.55L0.19 15.55" />
      </g>
      <g data-part="wall">
        <path d="M4 2.5v19" />
        <g data-part="r1">
          <rect data-fill="solid" x="4" y="4.5" width="16" height="3.5" rx="1" />
        </g>
        <g data-part="r2">
          <rect data-fill="solid" x="4" y="10.25" width="9.5" height="3.5" rx="1" />
        </g>
        <g data-part="r3">
          <rect data-fill="solid" x="4" y="16" width="13" height="3.5" rx="1" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Chart bar 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ChartBarIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="chart-bar-3">
      <g data-part="tap-l">
        <path d="M2.5 22.5H0" />
      </g>
      <g data-part="tap-r">
        <path d="M21.5 22.5H24" />
      </g>
      <g data-part="tile">
        <rect data-fill="solid" x="3" y="3" width="18" height="18" rx="4" />
        <g data-part="b1">
          <path data-fill="cutout" d="M8 16.5V13" />
        </g>
        <g data-part="b2">
          <path data-fill="cutout" d="M12 16.5V8" />
        </g>
        <g data-part="b3">
          <path data-fill="cutout" d="M16 16.5v-6" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
