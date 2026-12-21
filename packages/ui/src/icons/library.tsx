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
