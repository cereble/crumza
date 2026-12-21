import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Fingerprint. */
export function FingerprintIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="fingerprint">
      <path data-part="edge" data-fill="ink" d="M2.54 11.08C2.67 9.4 3.16 7.9 4.37 6.14" />
      <path
        data-part="rim"
        data-fill="ink"
        d="M7.53 3.79C8.8 3.07 10.36 2.67 12.04 2.67C17.79 2.67 21.48 6.53 21.48 12.14"
      />
      <g data-part="print">
        <path
          data-fill="ink"
          d="M4.17 17.02C7.54 13.84 4.92 6.47 12.03 6.47C15.94 6.47 17.63 8.99 17.67 12.38Q17.72 16.22 16.45 19.26"
        />
        <path
          data-fill="ink"
          d="M7.63 19.95C9.74 17.67 10.12 15.22 10.12 12.2C10.12 9.66 13.86 9.66 13.86 12.2Q13.86 17.29 11.93 20.86"
        />
      </g>
    </AnimatedIcon>
  );
}
