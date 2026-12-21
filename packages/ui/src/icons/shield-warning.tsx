import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Shield warning. */
export function ShieldWarningIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="shield-warning">
      <g data-part="shield">
        <path
          data-fill="solid"
          d="M9.8 2.29c1.26 0 3.17 1.63 5.75 2.09 1.71.31 2.13 1.14 2.13 3.68v1.8c0 5.73-5.09 11.02-7.88 11.02S1.92 15.59 1.92 9.86v-1.8c0-2.54.42-3.37 2.13-3.68C6.63 3.92 8.54 2.29 9.8 2.29Z"
        />
      </g>
      <g data-part="badge">
        <circle
          data-fill="paper"
          stroke="none"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          cx="16.67"
          cy="16.58"
          r="7.26"
        />
        <circle data-fill="solid" cx="16.67" cy="16.58" r="5.23" />
        <g data-part="stem">
          <path data-fill="cutout" d="M16.67 14.06v2.15" />
        </g>
        <g data-part="dot">
          <path data-fill="cutout" d="M16.66 19.08h.02" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
