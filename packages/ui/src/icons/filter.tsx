import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Filter, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function FilterIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="filter">
      <g data-part="funnel">
        <path data-fill="solid" d="M3 4h18l-7 8.5V19l-4 2v-8.5z" />
      </g>
      <g data-part="drop-1">
        <path d="M12 22h.01" />
      </g>
      <g data-part="drop-2">
        <path d="M12 22h.01" />
      </g>
    </AnimatedIcon>
  );
}

/** Filter 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function FilterIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="filter-2">
      <g data-part="all">
        <g data-part="a">
          <path d="M4 7h16" />
        </g>
        <g data-part="b">
          <path d="M7 12h10" />
        </g>
        <g data-part="c">
          <path d="M10 17h4" />
        </g>
      </g>
      <g data-part="drip">
        <path d="M12 20v1.6" />
      </g>
      <g data-part="flare">
        <path d="M19.42 19.42L21.05 21.05" />
        <path d="M4.58 19.42L2.95 21.05" />
        <path d="M4.58 4.58L2.95 2.95" />
        <path d="M19.42 4.58L21.05 2.95" />
      </g>
    </AnimatedIcon>
  );
}

/** Filter 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function FilterIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="filter-3">
      <g data-part="l1">
        <path d="M4 6H12.5" />
      </g>
      <g data-part="r1">
        <path d="M17.5 6H20" />
      </g>
      <g data-part="k1">
        <circle data-fill="solid" cx="15" cy="6" r="2" />
      </g>
      <g data-part="l2">
        <path d="M4 12H5.5" />
      </g>
      <g data-part="r2">
        <path d="M10.5 12H20" />
      </g>
      <g data-part="k2">
        <circle data-fill="solid" cx="8" cy="12" r="2" />
      </g>
      <g data-part="l3">
        <path d="M4 18H10.5" />
      </g>
      <g data-part="r3">
        <path d="M15.5 18H20" />
      </g>
      <g data-part="k3">
        <circle data-fill="solid" cx="13" cy="18" r="2" />
      </g>
    </AnimatedIcon>
  );
}
