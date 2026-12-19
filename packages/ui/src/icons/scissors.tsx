import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Scissors. */
export function ScissorsIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="scissors">
      <path
        data-part="lower-blade"
        data-fill="ink"
        d="M3.9 5.4C3.9 3.6 4.92 2.58 6.72 2.58S9.54 3.6 9.54 5.4S8.52 8.22 6.72 8.22S3.9 7.2 3.9 5.4ZM7.73 8.08C8.36 9.7 8.96 11.38 10.25 12C13.52 13.58 17.48 15.15 20.56 16.27"
      />
      <path
        data-part="upper-blade"
        data-fill="ink"
        d="M3.9 18.6C3.9 20.4 4.92 21.42 6.72 21.42S9.54 20.4 9.54 18.6S8.52 15.78 6.72 15.78S3.9 16.8 3.9 18.6ZM7.73 15.92C8.36 14.3 8.96 12.62 10.25 12C13.52 10.42 17.48 8.85 20.56 7.73"
      />
    </AnimatedIcon>
  );
}
