import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Images. */
export function ImagesIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="images">
      <path data-part="rear" data-fill="ink" d="M8.3 3.25H16.68C20.03 3.25 21.15 4.37 21.15 7.72V15.7" />
      <g data-part="snapshot">
        <path
          data-fill="solid"
          d="M7.4 7.2H12.85C16.16 7.2 17.22 8.35 17.22 11.75V16.2C17.22 19.6 16.16 20.75 12.85 20.75H7.4C4 20.75 2.85 19.6 2.85 16.2V11.75C2.85 8.35 4 7.2 7.4 7.2Z"
        />
        <path d="M3.27 18.37L4.47 17.17M15.74 15.19L17.06 16.55" />
        <path
          data-fill="cutout"
          d="M4.28 17.36L6.03 15.61C6.94 14.7 7.62 14.7 8.53 15.61L9.11 16.19C9.68 16.76 10.2 16.76 10.77 16.19L12.39 14.52C13.36 13.52 14.12 13.52 15.09 14.52L15.86 15.31"
        />
        <circle data-fill="hole" cx="7.09" cy="11.25" r="1.32" fill="currentColor" stroke="none" />
      </g>
    </AnimatedIcon>
  );
}
