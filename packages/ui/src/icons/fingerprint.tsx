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

/** Fingerprint check. */
export function FingerprintIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="fingerprint-2">
      <g data-part="press">
        <g data-part="outer">
          <path
            data-fill="ink"
            d="M2.34 13.36C2.9 11.61 2.33 9.69 3.65 7.15M6.37 4.19C7.7 3.17 9.34 2.68 11.28 2.68C16.77 2.68 19.62 5.98 19.62 11.02"
          />
        </g>
        <g data-part="middle">
          <path
            data-fill="ink"
            d="M4.33 17.8C7.18 14.79 5.69 10.95 7.53 8.31C8.33 7.16 9.57 6.65 11.24 6.65C14.36 6.65 15.7 8.72 15.7 11.63"
          />
        </g>
        <g data-part="inner">
          <path data-fill="ink" d="M7.66 20.73C10.87 17.24 9.82 12.79 11.06 10.77" />
        </g>
      </g>
      <g data-part="match">
        <g data-part="short">
          <path data-fill="ink" d="M16.21 19.72L13.99 17.5" />
        </g>
        <g data-part="long">
          <path data-fill="ink" d="M16.21 19.72L20.17 15.76" />
        </g>
      </g>
    </AnimatedIcon>
  );
}

/** Scan fingerprint. */
export function FingerprintIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="fingerprint-3">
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
