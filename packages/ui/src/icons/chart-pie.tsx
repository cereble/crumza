import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Chart pie, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ChartPieIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="chart-pie">
      <g data-part="click">
        <path d="M14.81 4.26L15.66 2.44" />
        <path d="M17.71 6.29L19.13 4.87" />
        <path d="M19.74 9.19L21.56 8.34" />
      </g>
      <g data-part="glint">
        <path d="M21.5 1.3v2.4M20.3 2.5h2.4" />
      </g>
      <g data-part="pie">
        <path data-fill="solid" d="M10.5 5.5a8 8 0 1 0 8 8h-8z" />
        <g data-part="slice">
          <path data-fill="solid" d="M13.5 2.5a8 8 0 0 1 8 8h-8z" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Chart pie 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ChartPieIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="chart-pie-2">
      <g data-part="burst">
        <path d="M19.2 3.42L20.48 1.89" />
        <path d="M23.03 13.94L25 14.29" />
        <path d="M15.83 22.52L16.51 24.4" />
        <path d="M4.8 20.58L3.52 22.11" />
        <path d="M0.97 10.06L-1 9.71" />
        <path d="M8.17 1.48L7.49 -0.4" />
      </g>
      <g data-part="w1">
        <path data-fill="solid" d="M13.25 11.55L13.25 3.55A8 8 0 0 1 18.39 17.67z" />
      </g>
      <g data-part="w2">
        <path data-fill="solid" d="M11.42 13.25L16.56 19.38A8 8 0 0 1 3.42 13.25z" />
      </g>
      <g data-part="w3">
        <path data-fill="solid" d="M10.75 10.75L2.75 10.75A8 8 0 0 1 10.75 2.75z" />
      </g>
    </AnimatedIcon>
  );
}

/** Chart pie 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function ChartPieIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="chart-pie-3">
      <g data-part="dock">
        <path d="M17.08 2.24L18 0.47" />
        <path d="M20.73 5.3L22.31 4.09" />
        <path d="M22.74 9.62L24.69 9.19" />
      </g>
      <g data-part="ring">
        <path data-fill="solid" d="M20.2 15.7A9 9 0 1 1 10.55 3.12L10.55 7.74A4.5 4.5 0 1 0 15.74 14.5z" />
      </g>
      <g data-part="orbit">
        <g data-part="seg">
          <path data-fill="solid" d="M13.45 3.12A9 9 0 0 1 20.96 12.9L16.49 11.7A4.5 4.5 0 0 0 13.45 7.74z" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
