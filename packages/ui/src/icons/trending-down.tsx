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

/** Rolling decline. */
export function TrendingDownIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="trending-down-2">
      <g data-part="slope">
        <path data-fill="ink" d="M5.15 5.96C13.94 5.96 11.96 11.11 19.6 17.54" />
        <path data-fill="ink" d="M14.25 18.23C20.37 18.63 20.71 18.21 20.29 12.14" />
      </g>
      <g data-part="point">
        <circle data-fill="surface" cx="5.15" cy="5.96" r="2.36" />
      </g>
    </AnimatedIcon>
  );
}

/** Impact drop. */
export function TrendingDownIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="trending-down-3">
      <g data-part="fall">
        <path
          data-fill="ink"
          d="M3.48 4.44C5.21 6.06 6.15 8.34 7.48 8.34C8.96 8.34 10.13 4.84 11.6 4.84C13.42 4.84 13.8 10.85 15.18 14.51"
        />
        <path data-fill="ink" d="M10.35 12.14C12.42 13.3 14.23 14.84 15.18 14.51C16.13 14.18 17.05 11.95 18.32 9.63" />
      </g>
      <g data-part="ledge">
        <path data-fill="ink" d="M5.51 19.05H14.87" />
      </g>
      <g data-part="lip">
        <path data-fill="ink" d="M15.13 19.05H19.31" />
      </g>
    </AnimatedIcon>
  );
}
