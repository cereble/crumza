import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Layout list, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function LayoutListIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="layout-list">
      <g data-part="bar">
        <path d="M23.6 3.5v5" />
      </g>
      <g data-part="row-a">
        <g data-part="pic-a">
          <rect data-fill="solid" x="3" y="3" width="7" height="7" rx="2" />
        </g>
        <path d="M14 4.5h7M14 8.5h4" />
      </g>
      <g data-part="row-b">
        <g data-part="pic-b">
          <rect data-fill="solid" x="3" y="14" width="7" height="7" rx="2" />
        </g>
        <path d="M14 15.5h7M14 19.5h4" />
      </g>
    </AnimatedIcon>
  );
}

/** Layout list 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function LayoutListIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="layout-list-2">
      <g data-part="snap">
        <path d="M19.5 10.5l1.5-1M20 12h2M19.5 13.5l1.5 1" />
      </g>
      <g data-part="row-a">
        <rect data-fill="solid" x="3" y="4.5" width="3" height="3" rx="1" />
        <path d="M10 6h11" />
      </g>
      <g data-part="row-c">
        <rect data-fill="solid" x="3" y="16.5" width="3" height="3" rx="1" />
        <path d="M10 18h9" />
      </g>
      <g data-part="row-b">
        <rect data-fill="solid" x="3" y="10.5" width="3" height="3" rx="1" />
        <path d="M10 12h7" />
      </g>
    </AnimatedIcon>
  );
}

/** Layout list 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function LayoutListIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="layout-list-3">
      <g data-part="spinner">
        <path d="M13.9 2.2a1.9 1.9 0 1 1-.8-1.55" />
      </g>
      <g data-part="card">
        <rect data-fill="solid" x="3" y="3" width="18" height="18" rx="3.5" />
        <g data-part="b1">
          <circle data-fill="hole" cx="7.5" cy="8" r="0.5" />
        </g>
        <g data-part="b2">
          <circle data-fill="hole" cx="7.5" cy="12" r="0.5" />
        </g>
        <g data-part="b3">
          <circle data-fill="hole" cx="7.5" cy="16" r="0.5" />
        </g>
        <path data-fill="cutout" data-part="l1" pathLength="1" d="M11 8h6" />
        <path data-fill="cutout" data-part="l2" pathLength="1" d="M11 12h6" />
        <path data-fill="cutout" data-part="l3" pathLength="1" d="M11 16h3.5" />
      </g>
    </AnimatedIcon>
  );
}
