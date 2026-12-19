import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Phone outgoing. */
export function PhoneOutgoingIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="phone-outgoing">
      <path
        data-part="handset"
        data-fill="solid"
        d="M3.25 6.48C3.25 4.04 4.01 3.25 6.24 3.25H6.82C8.17 3.25 8.64 3.67 9.11 5.05L9.97 7.55Q10.39 8.78 9.3 9.68Q8.21 10.58 8.75 11.56C9.61 13.12 10.88 14.39 12.44 15.25Q13.42 15.79 14.32 14.7Q15.22 13.61 16.45 14.03L18.95 14.89C20.33 15.36 20.75 15.83 20.75 17.18V17.76C20.75 19.99 19.96 20.75 17.52 20.75C10 20.75 3.25 14 3.25 6.48Z"
      />
      <path data-part="send" data-fill="ink" d="M14.7 9.3L20.145 3.855M15.83 3.52H19.14Q20.48 3.52 20.48 4.86V8.17" />
    </AnimatedIcon>
  );
}
