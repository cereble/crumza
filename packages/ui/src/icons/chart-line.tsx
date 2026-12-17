import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Chart line, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ChartLineIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="chart-line">
      <path d="M3 3v16a2 2 0 0 0 2 2h16" />
      <g data-part="spark">
        <path d="M17.92 5.8L16.36 4.9" />
        <path d="M19.58 4.64L19.27 2.86" />
        <path d="M21.54 5.16L22.7 3.78" />
        <path d="M22.4 7L24.2 7" />
      </g>
      <g data-part="s1">
        <path d="M7 16l4-5" />
        <g data-part="s2">
          <path d="M11 11l3.5 3" />
          <g data-part="s3">
            <path d="M14.5 14 20 7" />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Chart line 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ChartLineIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="chart-line-2">
      <path d="M3 20.5h18" />
      <g data-part="flash">
        <path d="M19.5 2.4L19.5 0.6" />
        <path d="M22.62 4.2L24.18 3.3" />
        <path d="M22.62 7.8L24.18 8.7" />
        <path d="M19.5 9.6L19.5 11.4" />
        <path d="M16.38 7.8L14.82 8.7" />
        <path d="M16.38 4.2L14.82 3.3" />
      </g>
      <path data-part="l1" pathLength="1" d="M5.6 14.07L8.4 10.43" />
      <path data-part="l2" pathLength="1" d="M10.84 10.2L13.16 12.3" />
      <path data-part="l3" pathLength="1" d="M15.5 12L18.5 7.5" />
      <g data-part="p1">
        <circle data-fill="solid" cx="4.5" cy="15.5" r="1.8" />
      </g>
      <g data-part="p2">
        <circle data-fill="solid" cx="9.5" cy="9" r="1.8" />
      </g>
      <g data-part="p3">
        <circle data-fill="solid" cx="14.5" cy="13.5" r="1.8" />
      </g>
      <g data-part="p4">
        <circle data-fill="solid" cx="19.5" cy="6" r="1.8" />
      </g>
    </AnimatedIcon>
  );
}

/** Chart line 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ChartLineIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="chart-line-3">
      <g data-part="area">
        <path data-fill="solid" d="M3 20.5v-7L8 9l4.5 4L21 5v15.5z" />
      </g>
      <g data-part="probe">
        <circle data-fill="knockout" cx="3" cy="13.5" r="1.6" />
      </g>
      <g data-part="peak">
        <path d="M21 -0.2v2.4M19.8 1h2.4" />
      </g>
    </AnimatedIcon>
  );
}
