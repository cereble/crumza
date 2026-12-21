import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Save to device. */
export function SaveToDeviceIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="save-to-device">
      <path data-part="shaft" data-fill="ink" d="M12 14.55V3.7" />
      <path data-part="left" data-fill="ink" d="M7.1 10.12c1.23 1.19 2.7 2.81 3.93 3.83c.38 .314 .61 .49 .97 .6" />
      <path
        data-part="right"
        data-fill="ink"
        d="M16.9 10.12c-1.23 1.19 -2.7 2.81 -3.93 3.83c-.38 .314 -.61 .49 -.97 .6"
      />
      <path data-part="bar-left" data-fill="ink" d="M12 20.25C9.85 20.25 6.86 20.17 4.72 19.99" />
      <path data-part="bar-right" data-fill="ink" d="M12 20.25C14.15 20.25 17.14 20.17 19.28 19.99" />
    </AnimatedIcon>
  );
}
