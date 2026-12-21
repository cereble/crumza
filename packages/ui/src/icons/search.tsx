import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Search. */
export function SearchIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="search">
      <g data-part="scope">
        <path data-part="grip" data-fill="ink" d="M16.23 16.23c1.28 1.4 3.22 3.38 4.81 4.76" />
        <path
          data-fill="solid"
          d="M10.55 3C15.25 3 18.1 5.85 18.1 10.55S15.25 18.1 10.55 18.1 3 15.25 3 10.55 5.85 3 10.55 3Z"
        />
        <path data-part="reflection" data-fill="cutout" d="M6.71 10.07c.13-2.02 1.39-3.29 3.42-3.42" />
        <g data-part="match" opacity="0">
          <path data-part="short-row" data-fill="cutout" d="M9.43 12.89 7.11 10.6" />
          <path data-part="long-row" data-fill="cutout" d="M9.43 12.89 13.99 8.42" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
