import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** USB. */
export function UsbIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="usb">
      <g data-part="base">
        <path data-fill="ink" d="M12 10.35V17.2" />
        <circle data-fill="solid" cx="12" cy="19.38" r="2.18" />
      </g>
      <g data-part="circle">
        <path data-fill="ink" d="M12 15.33C12 12.54 4.72 14.65 4.72 10.99V10.45" />
        <circle data-fill="solid" cx="4.72" cy="8.35" r="2.1" />
      </g>
      <g data-part="square">
        <path data-fill="ink" d="M12 13.32C12 10.53 19.28 12.64 19.28 8.98V8.44" />
        <path
          data-fill="solid"
          d="M19.28 4.24C20.89 4.24 21.38 4.73 21.38 6.34S20.89 8.44 19.28 8.44 17.18 7.95 17.18 6.34 17.67 4.24 19.28 4.24Z"
        />
      </g>
      <g data-part="arrow">
        <path data-fill="ink" d="M12 12.5V6.65" />
        <path
          data-fill="always"
          d="M11.57 3.8Q12 3.15 12.43 3.8L13.94 6.23Q14.32 6.88 13.61 6.88H10.39Q9.68 6.88 10.06 6.23Z"
        />
      </g>
    </AnimatedIcon>
  );
}
