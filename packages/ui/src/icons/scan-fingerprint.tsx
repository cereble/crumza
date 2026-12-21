import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Scan fingerprint. */
export function ScanFingerprintIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="scan-fingerprint">
      <path
        data-part="top"
        data-fill="ink"
        d="M2.59 5.92V5.66C2.59 3.68 3.29 2.98 5.27 2.98H5.92M21.41 5.92V5.66C21.41 3.68 20.71 2.98 18.73 2.98H18.08"
      />
      <path
        data-part="bottom"
        data-fill="ink"
        d="M2.59 18.08V18.34C2.59 20.32 3.29 21.02 5.27 21.02H5.92M21.41 18.08V18.34C21.41 20.32 20.71 21.02 18.73 21.02H18.08"
      />
      <g data-part="print">
        <path data-fill="ink" d="M5.87 14.85C7.04 11.55 5.12 5.81 12 5.81C16.78 5.81 18.24 9.55 17.47 15.13" />
        <path data-fill="ink" d="M8.94 17.47C11.44 14.18 8.47 9.69 12.05 9.69C14.92 9.69 13.96 14.52 13.03 18.09" />
      </g>
      <path data-part="read" opacity="0" d="M1.98 8.91H2.97M21.03 8.91H22.02" />
    </AnimatedIcon>
  );
}
