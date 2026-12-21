import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Search list. */
export function SearchListIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="search-list">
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
