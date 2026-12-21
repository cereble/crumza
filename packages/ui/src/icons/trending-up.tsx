import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Trending up. */
export function TrendingUpIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="trending-up">
      <g data-part="swing">
        <path data-fill="ink" d="M9.05 11.12c1.57 0 2.65 3.12 4.34 3.12" />
        <g data-part="tail">
          <path data-fill="ink" d="M3.03 18.46C5.19 15.82 7.18 11.12 9.05 11.12" />
        </g>
        <g data-part="rise">
          <path data-fill="ink" d="M13.39 14.24C14.84 14.24 16.94 8.8 19.84 6.79" />
          <g data-part="tip">
            <path data-fill="ink" d="M14.23 6.03C20.74 5.66 20.97 5.9 20.59 12.4" />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}
