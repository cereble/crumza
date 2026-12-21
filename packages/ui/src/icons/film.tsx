import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Film. */
export function FilmIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="film">
      <g data-part="carrier">
        <g data-part="film">
          <path d="M10.84 20.08H14.32C17.14 20.08 18.02 22.18 20.91 19.43" />
        </g>
        <circle data-fill="solid" cx="10.84" cy="11.58" r="8.5" />
        <g data-part="openings">
          <path
            data-fill="hole"
            d="M10.84 5.77C12.03 5.77 12.64 6.19 12.44 7.14C12.21 8.24 11.79 8.84 10.84 8.84S9.47 8.24 9.24 7.14C9.04 6.19 9.65 5.77 10.84 5.77ZM16.366 9.785C16.733 10.916 16.522 11.626 15.557 11.73C14.44 11.851 13.739 11.637 13.446 10.733S13.593 9.245 14.568 8.686C15.41 8.202 15.998 8.653 16.366 9.785ZM14.255 16.28C13.292 16.98 12.552 16.999 12.155 16.112C11.695 15.087 11.682 14.355 12.451 13.797S13.912 13.477 14.744 14.232C15.464 14.883 15.218 15.581 14.255 16.28ZM7.425 16.28C6.462 15.581 6.216 14.883 6.936 14.232C7.768 13.477 8.461 13.238 9.229 13.797S9.985 15.087 9.525 16.112C9.128 16.999 8.388 16.98 7.425 16.28ZM5.314 9.785C5.682 8.653 6.27 8.202 7.112 8.686C8.087 9.245 8.528 9.83 8.234 10.733S7.24 11.851 6.123 11.73C5.158 11.626 4.947 10.916 5.314 9.785Z"
            stroke="none"
            fill="currentColor"
          />
        </g>
        <circle data-fill="hole" cx="10.84" cy="11.58" r="0.94" stroke="none" fill="currentColor" />
      </g>
    </AnimatedIcon>
  );
}
