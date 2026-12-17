import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Trending up, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function TrendingUpIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="trending-up">
      <g data-part="spark">
        <path d="M21.01 3.24L20.7 1.47" />
        <path d="M23.48 4.02L24.75 2.75" />
        <path d="M24.26 6.49L26.03 6.8" />
      </g>
      <path data-part="line" pathLength="1" d="M2.5 17l6-6 4 4 9-9" />
      <g data-part="head">
        <path d="M15.5 6h6v6" />
      </g>
    </AnimatedIcon>
  );
}

/** Trending up 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function TrendingUpIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="trending-up-2">
      <g data-part="axes">
        <path d="M3 3v16a2 2 0 0 0 2 2h16" />
      </g>
      <path data-part="line" pathLength="1" d="M7 16l4-4.5 3 3L20 8" />
      <g data-part="head">
        <path d="M15.5 8H20v4.5" />
      </g>
      <g data-part="spark">
        <path d="M20.38 5.83L20.69 4.06" />
        <path d="M21.8 6.74L23.28 5.71" />
        <path d="M22.17 8.38L23.94 8.69" />
      </g>
    </AnimatedIcon>
  );
}

/** Trending up 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function TrendingUpIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="trending-up-3">
      <g data-part="spark">
        <path d="M20.99 1.24L21.3 -0.53" />
        <path d="M22.92 2.6L24.48 1.7" />
        <path d="M23.13 4.96L24.82 5.57" />
      </g>
      <g data-part="lever">
        <path d="M3 11 20.5 4" />
        <path d="M16.7 2.75 20.5 4 18.6 7.5" />
      </g>
      <g data-part="c1">
        <rect data-fill="solid" x="3.5" y="16" width="3.5" height="4.5" rx="1" />
      </g>
      <g data-part="c2">
        <rect data-fill="solid" x="10.25" y="13.5" width="3.5" height="7" rx="1" />
      </g>
      <g data-part="c3">
        <rect data-fill="solid" x="17" y="11" width="3.5" height="9.5" rx="1" />
      </g>
    </AnimatedIcon>
  );
}
