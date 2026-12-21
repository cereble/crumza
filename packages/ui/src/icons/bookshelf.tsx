import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Bookshelf. */
export function BookshelfIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="bookshelf">
      <g data-part="upper-volume">
        <path
          data-fill="solid"
          d="M3.79 8.74V4.66C3.79 3.29 4.26 2.82 5.63 2.82H5.99C7.36 2.82 7.83 3.29 7.83 4.66V8.74C7.83 9.98 7.42 10.39 6.18 10.39H5.44C4.2 10.39 3.79 9.98 3.79 8.74Z"
        />
      </g>
      <g data-part="upper-spine">
        <path data-fill="ink" d="M11.97 10.18V4.54" />
      </g>
      <g data-part="upper-lean">
        <path data-fill="ink" d="M19.31 10.18L16.17 3.19" />
      </g>
      <g data-part="lower-volume">
        <path
          data-fill="solid"
          d="M16.17 19.72V16.7C16.17 15.33 16.64 14.86 18.01 14.86H18.37C19.74 14.86 20.21 15.33 20.21 16.7V19.72C20.21 20.96 19.8 21.37 18.56 21.37H17.82C16.58 21.37 16.17 20.96 16.17 19.72Z"
        />
      </g>
      <g data-part="lower-spine">
        <path data-fill="ink" d="M12.03 21.16V16.03" />
      </g>
      <g data-part="lower-lean">
        <path data-fill="ink" d="M4.83 21.16L7.68 15.43" />
      </g>
      <path data-fill="ink" d="M2.53 10.48H21.47M2.53 21.46H21.47" />
    </AnimatedIcon>
  );
}
