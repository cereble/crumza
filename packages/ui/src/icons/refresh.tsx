import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Refresh. */
export function RefreshIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="refresh">
      <g data-part="cycle">
        <path data-part="tail" data-fill="ink" d="M19.0016 15.4149A7.79 7.79 0 0 1 4.2147 12.2719" />
        <path data-fill="ink" d="M4.5504 14.2776A7.79 7.79 0 0 1 19.1165 8.8315" />
        <path
          data-part="head"
          data-fill="ink"
          d="M14.81 9.03C15.95 9.22 17.2 9.32 18.22 9.26Q19.65 9.17 19.89 7.74C20.07 6.74 20.15 5.57 20.2 4.72"
        />
      </g>
    </AnimatedIcon>
  );
}
