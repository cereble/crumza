import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Refresh, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function RefreshIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="refresh">
      <g data-part="smear">
        <path d="M20 12a8 8 0 1 1-2.3-5.7" />
        <path data-fill="solid" d="M17.7 2.3v4h-4" />
      </g>
      <g data-part="arrow">
        <path d="M20 12a8 8 0 1 1-2.3-5.7" />
        <path data-fill="solid" d="M17.7 2.3v4h-4" />
      </g>
    </AnimatedIcon>
  );
}

/** Refresh 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function RefreshIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="refresh-2">
      <g data-part="all">
        <path d="M3 11v-1a4 4 0 0 1 4-4h12" />
        <g data-part="th">
          <path d="M19 6h1.5M16.5 2.5L20.5 6l-4 3.5" />
        </g>
        <path d="M21 13v1a4 4 0 0 1-4 4H5" />
        <g data-part="bh">
          <path d="M5 18H3.5M7.5 14.5L3.5 18l4 3.5" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
