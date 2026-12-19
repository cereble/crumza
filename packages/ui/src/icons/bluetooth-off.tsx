import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Bluetooth off. */
export function BluetoothOffIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="bluetooth-off">
      <path
        data-part="cap"
        data-fill="solid"
        d="M12.17 5.62V4.18C12.17 2.59 12.9 2.331 14.18 3.227L17.87 5.81C18.91 6.538 18.91 7.182 17.87 7.91L15.94 9.261Q15.517 9.557 15.152 9.192L12.47 6.51Q12.17 6.21 12.17 5.62Z"
      />
      <path
        data-part="loop"
        data-fill="solid"
        d="M11.56 11.56V19.58C11.56 21.17 12.29 21.429 13.57 20.533L17.666 17.666"
      />
      <path data-part="leg" data-fill="ink" d="M11.56 11.56L5.52 15.788" />
      <path data-part="cut" data-fill="ink" d="M4 4L20 20" />
    </AnimatedIcon>
  );
}
