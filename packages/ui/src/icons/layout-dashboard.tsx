import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Dashboard, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function LayoutDashboardIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="layout-dashboard">
      <g data-part="tile-1">
        <rect data-fill="solid" x="3" y="3" width="7" height="9" rx="1.5" />
      </g>
      <g data-part="tile-2">
        <rect data-fill="solid" x="14" y="3" width="7" height="5" rx="1.5" />
      </g>
      <g data-part="tile-3">
        <rect data-fill="solid" x="14" y="12" width="7" height="9" rx="1.5" />
      </g>
      <g data-part="tile-4">
        <rect data-fill="solid" x="3" y="16" width="7" height="5" rx="1.5" />
      </g>
      <g data-part="spark">
        <path d="M12 12.8v2.4M10.8 14h2.4" />
      </g>
    </AnimatedIcon>
  );
}

/** Dashboard 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function LayoutDashboardIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="layout-dashboard-2">
      <g data-part="wheel">
        <g data-part="t1">
          <rect data-fill="solid" x="3" y="3" width="7" height="7" rx="1.8" />
        </g>
        <g data-part="t2">
          <rect data-fill="solid" x="14" y="3" width="7" height="7" rx="1.8" />
        </g>
        <g data-part="t3">
          <rect data-fill="solid" x="14" y="14" width="7" height="7" rx="1.8" />
        </g>
        <g data-part="t4">
          <rect data-fill="solid" x="3" y="14" width="7" height="7" rx="1.8" />
        </g>
      </g>
      <g data-part="spark">
        <path d="M12 10.4v3.2M10.4 12h3.2" />
      </g>
    </AnimatedIcon>
  );
}

/** Dashboard 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function LayoutDashboardIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="layout-dashboard-3">
      <g data-part="frame">
        <rect data-fill="solid" x="3" y="3" width="18" height="18" rx="3.5" />
        <g data-part="block">
          <rect data-fill="hole" x="12.2" y="13.2" width="5.6" height="4.6" rx="1" />
        </g>
        <g data-part="rail">
          <path data-fill="cutout" d="M9 3.5v17" />
        </g>
        <path data-fill="cutout" data-part="bar" pathLength="1" d="M9 10h11.5" />
      </g>
    </AnimatedIcon>
  );
}
