import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Volume levels. */
export function VolumeLevelsIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="volume-levels">
      <path
        data-part="cone"
        data-fill="solid"
        d="M2.66 12C2.66 9.86 3.15 9.14 4.75 9.02 5.81 8.94 6.32 8.05 7.38 7.12 8.11 6.48 9.27 6.99 9.27 7.98V16.02C9.27 17.01 8.11 17.52 7.38 16.88 6.32 15.95 5.81 15.06 4.75 14.98 3.15 14.86 2.66 14.14 2.66 12Z"
      />
      <path data-part="low" data-fill="ink" d="M13.24 13.75V17.74" />
      <path data-part="middle" data-fill="ink" d="M17.2 10.34V17.74" />
      <path data-part="high" data-fill="ink" d="M21.16 6.22V17.74" />
    </AnimatedIcon>
  );
}
