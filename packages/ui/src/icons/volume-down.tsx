import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Volume down. */
export function VolumeDownIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="volume-down">
      <path
        data-part="driver"
        data-fill="solid"
        d="M5 12C5 9.4 5.6 8.64 7.65 8.55 9.09 8.48 9.67 7.39 11.44 5.89 12.29 5.17 13.58 5.79 13.58 6.88V17.12C13.58 18.21 12.29 18.83 11.44 18.11 9.67 16.61 9.09 15.52 7.65 15.45 5.6 15.36 5 14.6 5 12Z"
      />
      <path data-part="fall" data-fill="ink" d="M18.08 9.08C19.6 10.6 19.6 13.4 18.08 14.92" />
    </AnimatedIcon>
  );
}
