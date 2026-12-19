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

/** Growth chart. */
export function TrendingUpIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="trending-up-2">
      <path data-fill="ink" d="M2.55 3.05V15.87C2.55 19.71 4.23 21.13 8.13 21.13H21.1" />
      <g data-part="base">
        <path data-fill="ink" d="M7.42 15.77C8.86 13.8 9.61 11.71 10.89 11.71C12.03 11.71 12.64 13.8 13.91 13.8" />
      </g>
      <g data-part="shoot">
        <path data-fill="ink" d="M13.91 13.8C15.48 13.8 17.33 9.11 19.36 7.55" />
        <path data-fill="ink" d="M14.85 6.8C20.13 6.5 20.47 6.77 20.15 12.06" />
      </g>
      <g data-part="target" opacity="0">
        <path data-fill="ink" d="M6.4 4.5h.05M10.29 4.5h.05" />
      </g>
    </AnimatedIcon>
  );
}

/** Upward steps. */
export function TrendingUpIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="trending-up-3">
      <g data-part="arrow">
        <path data-fill="ink" d="M3.45 10.94C8.56 10.46 15.04 8.01 19.78 4.19" />
        <path data-fill="ink" d="M15.94 3.55C20.81 3.22 20.9 3.38 20.2 7.79" />
      </g>
      <g data-part="first">
        <path
          data-fill="solid"
          d="M4.13 15.65H4.87C6.18 15.65 6.63 16.1 6.63 17.41V19.13C6.63 20.44 6.18 20.89 4.87 20.89H4.13C2.82 20.89 2.37 20.44 2.37 19.13V17.41C2.37 16.1 2.82 15.65 4.13 15.65Z"
        />
      </g>
      <g data-part="second">
        <path
          data-fill="solid"
          d="M11.63 13.85H12.37C13.68 13.85 14.13 14.3 14.13 15.61V19.13C14.13 20.44 13.68 20.89 12.37 20.89H11.63C10.32 20.89 9.87 20.44 9.87 19.13V15.61C9.87 14.3 10.32 13.85 11.63 13.85Z"
        />
      </g>
      <g data-part="third">
        <path
          data-fill="solid"
          d="M19.13 12.05H19.87C21.18 12.05 21.63 12.5 21.63 13.81V19.13C21.63 20.44 21.18 20.89 19.87 20.89H19.13C17.82 20.89 17.37 20.44 17.37 19.13V13.81C17.37 12.5 17.82 12.05 19.13 12.05Z"
        />
      </g>
    </AnimatedIcon>
  );
}
