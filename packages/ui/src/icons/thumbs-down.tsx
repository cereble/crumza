import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Thumbs down. */
export function ThumbsDownIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="thumbs-down">
      <path
        data-part="hand"
        data-fill="solid"
        d="M14.43 7.52C14.43 4.57 13.42 3.72 10.5 3.72H8.25C5.57 3.72 4.18 4.51 3.58 6.91L2.83 9.91C2.12 12.75 3.14 14.21 5.75 14.21H7.17C8.32 14.21 8.89 14.97 8.57 16.09C8.37 16.79 8.13 17.54 8.13 18.28C8.13 21.04 11.15 21.35 11.77 19.18C12.21 17.64 12.61 16.86 13.44 15.2C14.14 13.8 14.43 12.77 14.43 11.06Z"
      />
      <path
        data-part="cuff"
        data-fill="solid"
        d="M19.83 3.72C18.4 3.72 17.95 4.24 17.95 5.86V11.96C17.95 13.58 18.4 14.1 19.83 14.1C21.26 14.1 21.71 13.58 21.71 11.96V5.86C21.71 4.24 21.26 3.72 19.83 3.72Z"
      />
    </AnimatedIcon>
  );
}
