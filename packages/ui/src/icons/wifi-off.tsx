import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Wi-Fi off. */
export function WifiOffIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="wifi-off">
      <path
        data-part="origin"
        data-fill="bead"
        d="M11.26 19.45c0-.53.21-.74.74-.74s.74.21.74.74-.21.74-.74.74-.74-.21-.74-.74Z"
      />
      <path
        data-part="lower"
        data-fill="ink"
        d="M2.68 8.73C3.846 7.51 4.902 6.624 6 6M5.66 12.02C7.052 10.654 8.16 9.915 9.57 9.57M8.75 15.32C9.78 14.4 10.64 13.95 12 13.95Q13.36 13.95 14.53 14.53"
      />
      <path
        data-part="upper"
        data-fill="ink"
        d="M11.24 4.64C15.65 4.5 18.21 5.41 21.32 8.73M16.93 10.45Q17.79 11.12 18.63 12.2"
      />
      <path data-part="cut" data-fill="ink" d="M4 4L20 20" />
    </AnimatedIcon>
  );
}
