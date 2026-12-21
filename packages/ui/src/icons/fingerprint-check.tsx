import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Fingerprint check. */
export function FingerprintCheckIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="fingerprint-check">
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
