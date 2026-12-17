import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Layout grid, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function LayoutGridIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="layout-grid">
      <g data-part="flash">
        <path d="M0.2 5L-1.6 5" />
        <path d="M1.61 1.61L0.33 0.33" />
        <path d="M5 0.2L5 -1.6" />
      </g>
      <g data-part="t1">
        <rect data-fill="solid" x="3" y="3" width="4" height="4" rx="1.2" />
      </g>
      <g data-part="t2">
        <rect data-fill="solid" x="10" y="3" width="4" height="4" rx="1.2" />
      </g>
      <g data-part="t3">
        <rect data-fill="solid" x="17" y="3" width="4" height="4" rx="1.2" />
      </g>
      <g data-part="t4">
        <rect data-fill="solid" x="3" y="10" width="4" height="4" rx="1.2" />
      </g>
      <g data-part="t5">
        <rect data-fill="solid" x="10" y="10" width="4" height="4" rx="1.2" />
      </g>
      <g data-part="t6">
        <rect data-fill="solid" x="17" y="10" width="4" height="4" rx="1.2" />
      </g>
      <g data-part="t7">
        <rect data-fill="solid" x="3" y="17" width="4" height="4" rx="1.2" />
      </g>
      <g data-part="t8">
        <rect data-fill="solid" x="10" y="17" width="4" height="4" rx="1.2" />
      </g>
      <g data-part="t9">
        <rect data-fill="solid" x="17" y="17" width="4" height="4" rx="1.2" />
      </g>
    </AnimatedIcon>
  );
}

/** Layout grid 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function LayoutGridIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="layout-grid-2">
      <g data-part="board">
        <g data-part="glint">
          <path d="M19.76 15.24L20.89 14.11" />
          <path d="M19.76 19.76L20.89 20.89" />
          <path d="M15.24 19.76L14.11 20.89" />
          <path d="M15.24 15.24L14.11 14.11" />
        </g>
        <g data-part="slot">
          <circle data-fill="solid" cx="17.5" cy="17.5" r="1.25" />
        </g>
        <g data-part="a">
          <rect data-fill="solid" x="3" y="3" width="7" height="7" rx="2" />
        </g>
        <g data-part="b">
          <rect data-fill="solid" x="14" y="3" width="7" height="7" rx="2" />
        </g>
        <g data-part="c">
          <rect data-fill="solid" x="3" y="14" width="7" height="7" rx="2" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Layout grid 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function LayoutGridIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="layout-grid-3">
      <g data-part="frame">
        <rect data-fill="solid" x="3" y="3" width="18" height="18" rx="3.5" />
        <g data-part="vline">
          <path data-fill="cutout" d="M12 3v18" />
        </g>
        <g data-part="hline">
          <path data-fill="cutout" d="M3 12h18" />
        </g>
        <g data-part="cells">
          <path data-fill="cutout" d="M7.5 7.5h.01" />
          <path data-fill="cutout" d="M16.5 7.5h.01" />
          <path data-fill="cutout" d="M16.5 16.5h.01" />
          <path data-fill="cutout" d="M7.5 16.5h.01" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
