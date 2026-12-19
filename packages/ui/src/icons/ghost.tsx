import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Ghost. */
export function GhostIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="ghost">
      <path
        data-part="veil"
        data-fill="solid"
        d="M12 3.51C16.78 3.51 19.64 6.84 19.64 11.24C19.64 15.26 20.57 15.86 20.57 18.21C20.57 19.51 19.81 20.18 18.69 20.18C17.26 20.18 17.13 18.72 15.32 18.72C13.49 18.72 13.74 20.75 12 20.75C10.26 20.75 10.51 18.72 8.68 18.72C6.87 18.72 6.74 20.18 5.31 20.18C4.19 20.18 3.43 19.51 3.43 18.21C3.43 15.86 4.36 15.26 4.36 11.24C4.36 6.84 7.22 3.51 12 3.51Z"
      />
      <path
        data-part="gaze"
        data-fill="hole"
        fill="currentColor"
        stroke="none"
        d="M9.1 8.24C10.52 8.24 10.52 12.16 9.1 12.16C7.68 12.16 7.68 8.24 9.1 8.24ZM14.9 8.24C16.32 8.24 16.32 12.16 14.9 12.16C13.48 12.16 13.48 8.24 14.9 8.24Z"
      />
      <path
        data-part="gasp"
        data-fill="hole"
        fill="currentColor"
        stroke="none"
        d="M12 13.48C13.84 13.48 13.84 15.52 12 15.52C10.16 15.52 10.16 13.48 12 13.48Z"
      />
    </AnimatedIcon>
  );
}
