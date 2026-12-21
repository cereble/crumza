import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Trending down. */
export function TrendingDownIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="trending-down">
      <g data-part="swing">
        <path data-fill="ink" d="M9.05 12.88c1.57 0 2.65-3.12 4.34-3.12" />
        <g data-part="tail">
          <path data-fill="ink" d="M3.03 5.54C5.19 8.18 7.18 12.88 9.05 12.88" />
        </g>
        <g data-part="drop">
          <path data-fill="ink" d="M13.39 9.76C14.84 9.76 16.94 15.2 19.84 17.21" />
          <g data-part="tip">
            <path data-fill="ink" d="M14.23 17.97C20.74 18.34 20.97 18.1 20.59 11.6" />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}
