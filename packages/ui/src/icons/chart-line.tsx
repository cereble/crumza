import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Chart line. */
export function ChartLineIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="chart-line">
      <path data-fill="ink" d="M2.85 3.4V14.85C2.85 19.15 4.35 20.65 8.65 20.65H20.95" />
      <path
        data-part="line"
        data-fill="ink"
        d="M8.35 14.8L10.29 10.08Q11 8.38 12.2 9.82L14.03 12.02Q15.05 13.25 15.98 11.86L19.5 6.4"
      />
      <path
        data-part="marker"
        data-fill="bead"
        d="M19.5 5.28c0.7 0 1.12 0.42 1.12 1.12s-0.42 1.12 -1.12 1.12 -1.12 -0.42 -1.12 -1.12 0.42 -1.12 1.12 -1.12Z"
      />
    </AnimatedIcon>
  );
}

/** Data points. */
export function ChartLineIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="chart-line-2">
      <path d="M2.24 20.45h19.52" />
      <g data-part="rise">
        <path strokeLinecap="butt" d="M3.75 15.25 9.25 8.6" />
      </g>
      <g data-part="dip">
        <path strokeLinecap="butt" d="M9.25 8.6 14.75 13.46" />
      </g>
      <g data-part="climb">
        <path strokeLinecap="butt" d="M14.75 13.46 20.25 5.99" />
      </g>
      <g data-part="first">
        <path
          data-fill="surface"
          d="M3.75 13.5c1.085 0 1.75 0.665 1.75 1.75s-0.665 1.75 -1.75 1.75s-1.75 -0.665 -1.75 -1.75s0.665 -1.75 1.75 -1.75Z"
        />
      </g>
      <g data-part="second">
        <path
          data-fill="surface"
          d="M9.25 6.85c1.085 0 1.75 0.665 1.75 1.75s-0.665 1.75 -1.75 1.75s-1.75 -0.665 -1.75 -1.75s0.665 -1.75 1.75 -1.75Z"
        />
      </g>
      <g data-part="third">
        <path
          data-fill="surface"
          d="M14.75 11.71c1.085 0 1.75 0.665 1.75 1.75s-0.665 1.75 -1.75 1.75s-1.75 -0.665 -1.75 -1.75s0.665 -1.75 1.75 -1.75Z"
        />
      </g>
      <g data-part="last">
        <path
          data-fill="surface"
          d="M20.25 4.24c1.085 0 1.75 0.665 1.75 1.75s-0.665 1.75 -1.75 1.75s-1.75 -0.665 -1.75 -1.75s0.665 -1.75 1.75 -1.75Z"
        />
      </g>
    </AnimatedIcon>
  );
}

/** Area plot. */
export function ChartLineIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="chart-line-3">
      <path
        data-fill="solid"
        strokeLinecap="butt"
        d="M3 12V18.25C3 20.3 3.89 21.15 6.4 21.15H17.6C20.11 21.15 21 20.3 21 18.25V12"
      />
      <path
        data-part="crest"
        data-fill="solid"
        strokeLinecap="butt"
        d="M3 16V10.08C3 9.03 3.3 8.62 4.4 7.99L6.49 6.79C7.78 6.05 8.61 6.39 9.85 7.59L11.17 8.85C12.51 10.06 13.27 10.08 14.74 8.73L17.94 5.83C19.7 4.24 21 4.5 21 6.8V16"
      />
      <path
        data-part="ridge"
        data-fill="cutout"
        d="M4.27 15.65C5 15.51 5.3 14.92 6.1 14.02C7.4 12.56 8.18 12.72 9.97 13.7L11.97 14.79C13.38 15.56 14.36 15.29 15.51 14.14L18.08 11.73C18.67 11.18 19.06 10.9 19.73 10.72"
      />
    </AnimatedIcon>
  );
}
