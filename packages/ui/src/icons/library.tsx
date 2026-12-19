import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Library. */
export function LibraryIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="library">
      <g data-part="first">
        <path
          data-fill="solid"
          d="M3.67 3.92H3.77C5.01 3.92 5.45 4.36 5.45 5.6V19C5.45 20.24 5.01 20.68 3.77 20.68H3.67C2.43 20.68 2 20.24 2 19V5.6C2 4.36 2.43 3.92 3.67 3.92Z"
        />
        <path data-fill="cutout" d="M3.12 8.33H4.33" />
      </g>
      <g data-part="second">
        <path
          data-fill="solid"
          d="M10.99 5.48H11.19C12.34 5.48 12.74 5.89 12.74 7.04V19.12C12.74 20.27 12.34 20.68 11.19 20.68H10.99C9.84 20.68 9.44 20.27 9.44 19.12V7.04C9.44 5.89 9.84 5.48 10.99 5.48Z"
        />
      </g>
      <g data-part="last">
        <path
          data-fill="solid"
          d="M17.66 7.45L17.94 7.4C19.14 7.18 19.64 7.53 19.85 8.73L21.65 18.66C21.87 19.86 21.52 20.36 20.32 20.58L20.04 20.62C18.84 20.84 18.34 20.5 18.13 19.29L16.33 9.37C16.11 8.16 16.46 7.67 17.66 7.45Z"
        />
        <path data-fill="cutout" d="M18.7 16.35L20.08 16.1" />
      </g>
    </AnimatedIcon>
  );
}

/** Bookshelf. */
export function LibraryIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="library-2">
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

/** Public library. */
export function LibraryIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="library-3">
      <g data-part="book">
        <path
          data-fill="solid"
          d="M12 3.94C10.36 3.12 8.15 2.65 5.42 2.65C3.83 2.65 3.18 3.17 3.18 4.44V6.15C3.18 7.43 3.83 7.95 5.42 7.95C8.15 7.95 10.36 8.42 12 9.23C13.64 8.42 15.85 7.95 18.58 7.95C20.17 7.95 20.82 7.43 20.82 6.15V4.44C20.82 3.17 20.17 2.65 18.58 2.65C15.85 2.65 13.64 3.12 12 3.94Z"
        />
        <path data-fill="cutout" d="M12 3.76V9.33" />
      </g>
      <g data-part="left-column">
        <path data-fill="ink" d="M5.08 12.51V16.44" />
      </g>
      <g data-part="center-column">
        <path data-fill="ink" d="M12 13.52V16.44" />
      </g>
      <g data-part="right-column">
        <path data-fill="ink" d="M18.92 12.51V16.44" />
      </g>
      <path data-fill="ink" d="M2.95 21.48H21.05" />
    </AnimatedIcon>
  );
}
