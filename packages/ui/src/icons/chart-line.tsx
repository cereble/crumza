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
