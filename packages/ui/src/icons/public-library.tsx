import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Public library. */
export function PublicLibraryIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="public-library">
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
