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

/** Zoom in. */
export function SearchIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="search-2">
      <g data-part="lens">
        <path data-part="grip" data-fill="ink" d="M15.7 15.7c1.39 1.52 3.49 3.68 5.18 5.13" />
        <path
          data-fill="solid"
          d="M10.1 2.62C14.76 2.62 17.58 5.44 17.58 10.1S14.76 17.58 10.1 17.58 2.62 14.76 2.62 10.1 5.44 2.62 10.1 2.62Z"
        />
        <path data-part="left" data-fill="cutout" d="M10.1 10.1h-3.08" />
        <path data-part="right" data-fill="cutout" d="M10.1 10.1h3.08" />
        <path data-part="top" data-fill="cutout" d="M10.1 10.1v-3.08" />
        <path data-part="bottom" data-fill="cutout" d="M10.1 10.1v3.08" />
      </g>
    </AnimatedIcon>
  );
}

/** Search list. */
export function SearchIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="search-3">
      <path data-part="first-start" data-fill="ink" d="M3 4.5h5.7" />
      <path data-part="first-end" data-fill="ink" d="M8.7 4.5h5.7" />
      <path data-part="short" data-fill="ink" d="M5 10.27H3" />
      <path data-part="long" data-fill="ink" d="M5 10.27h3.72" />
      <path data-part="last" data-fill="ink" d="M3 16.48h4.33" />
      <path data-part="grip" data-fill="ink" d="M19.52 18.39c.73 .79 1.51 1.82 2.32 2.74" />
      <path
        data-part="lens"
        data-fill="solid"
        d="M16.15 10.44c2.85 0 4.58 1.73 4.58 4.58s-1.73 4.58 -4.58 4.58 -4.58 -1.73 -4.58 -4.58 1.73 -4.58 4.58 -4.58Z"
      />
    </AnimatedIcon>
  );
}
