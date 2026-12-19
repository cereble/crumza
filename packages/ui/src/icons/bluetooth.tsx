import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Bluetooth. */
export function BluetoothIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="bluetooth">
      <path
        data-part="top"
        data-fill="solid"
        d="M11.56 12V4.42C11.56 2.83 12.29 2.571 13.57 3.467L17.16 5.98C18.2 6.708 18.2 7.352 17.16 8.08Z"
      />
      <path
        data-part="bottom"
        data-fill="solid"
        d="M11.56 12V19.58C11.56 21.17 12.29 21.429 13.57 20.533L17.16 18.02C18.2 17.292 18.2 16.648 17.16 15.92Z"
      />
      <path data-part="pair" data-fill="ink" d="M5.52 7.772L11.56 12L5.52 16.228" />
    </AnimatedIcon>
  );
}
