import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Barcode. */
export function BarcodeIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="barcode">
      <path data-fill="ink" d="M6.24 7.82V16.18M9.9 7.82V14.68M14.1 7.82V14.68M17.76 7.82V16.18" />
      <path
        data-part="clearance"
        data-fill="paper"
        stroke="none"
        opacity="0"
        d="M4.64 8.14a1.6 1.2 0 0 0 3.2 0h.46a1.6 1.2 0 0 0 3.2 0h1a1.6 1.2 0 0 0 3.2 0h.46a1.6 1.2 0 0 0 3.2 0V15.86a1.6 1.2 0 0 0-3.2 0h-.46a1.6 1.2 0 0 0-3.2 0h-1a1.6 1.2 0 0 0-3.2 0h-.46a1.6 1.2 0 0 0-3.2 0Z"
      />
      <path data-part="laser" data-fill="ink" opacity="0" d="M6.24 12H17.76" />
      <path
        data-part="upper"
        data-fill="ink"
        d="M2.37 8.25V7.62C2.37 4.63 3.26 3.74 6.5 3.74H7.13M16.87 3.74H17.5C20.74 3.74 21.63 4.63 21.63 7.62V8.25"
      />
      <path
        data-part="lower"
        data-fill="ink"
        d="M2.37 15.75V16.38C2.37 19.37 3.26 20.26 6.5 20.26H7.13M16.87 20.26H17.5C20.74 20.26 21.63 19.37 21.63 16.38V15.75"
      />
    </AnimatedIcon>
  );
}
