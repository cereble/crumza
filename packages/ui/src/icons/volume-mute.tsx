import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Volume mute. */
export function VolumeMuteIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="volume-mute">
      <path
        data-part="driver"
        data-fill="solid"
        d="M5.64 12C5.64 9.17 6.33 8.35 8.66 8.28L9.94 8.24C11.52 8.19 12.5 6.71 14.45 5.14C15.64 4.18 17.42 4.97 17.42 6.42V17.58C17.42 19.03 15.64 19.82 14.45 18.86C12.5 17.29 11.52 15.81 9.94 15.76L8.66 15.72C6.33 15.65 5.64 14.83 5.64 12Z"
      />
    </AnimatedIcon>
  );
}
