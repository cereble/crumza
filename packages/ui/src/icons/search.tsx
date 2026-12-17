import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Search, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function SearchIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="search">
      <g data-part="ping">
        <circle cx="11" cy="11" r="6.5" />
      </g>
      <g data-part="glass">
        <circle data-fill="solid" cx="11" cy="11" r="6.5" />
        <path d="M16 16l4.25 4.25" />
        <g data-part="glint">
          <path data-fill="cutout" d="M7.9 10.2a3.3 3.3 0 0 1 2.5-2.4" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Search 2, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function SearchIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="search-2">
      <g data-part="ping">
        <circle cx="10.5" cy="10.5" r="6.5" />
      </g>
      <g data-part="orbit">
        <g data-part="level">
          <g data-part="zoom">
            <circle data-fill="solid" cx="10.5" cy="10.5" r="6.5" />
            <path d="M15.4 15.4 20.5 20.5" />
            <g data-part="plus">
              <path data-fill="cutout" d="M10.5 7.8v5.4M7.8 10.5h5.4" />
            </g>
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Search 3, an animated icon. It plays on a hover of itself or of the control around it, unless `trigger` says otherwise. */
export function SearchIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="search-3">
      <path data-part="l1" pathLength="1" d="M3 5.5h13" />
      <path data-part="l2" pathLength="1" d="M3 10.5h6.5" />
      <path data-part="l3" pathLength="1" d="M3 15.5h5" />
      <g data-part="ping">
        <circle cx="15.5" cy="14.5" r="4.5" />
      </g>
      <g data-part="glass">
        <circle data-fill="solid" cx="15.5" cy="14.5" r="4.5" />
        <path d="M18.9 17.9 21.5 20.5" />
      </g>
    </AnimatedIcon>
  );
}
