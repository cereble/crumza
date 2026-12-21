import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Bitten apple. */
export function BittenAppleIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="bitten-apple">
      <g data-part="apple">
        <g data-part="stem">
          <path d="M11.65 8.53C11.65 6.87 11.5 5.83 11.16 4.74C10.86 3.79 9.92 3.15 8.74 2.93" />
          <g data-part="leaf">
            <path
              data-fill="solid"
              d="M11.16 4.74C11.82 2.41 14.11 1.58 17.21 2.16C16.11 4.94 13.96 5.61 11.16 4.74Z"
            />
          </g>
        </g>
        <path
          data-fill="solid"
          d="M11.65 8.53C10.42 8.53 9.18 7.54 7.73 7.54C5.16 7.54 3.57 8.73 3.11 10.36C6.49 9.85 8.05 12.25 5.93 13.77C8.84 14.16 8.13 17.41 4.47 17.44C5.27 19.73 7.21 21.12 8.96 21.12C10.08 21.12 10.68 20.51 11.93 20.51C13.24 20.51 13.6 21.12 14.63 21.12C18.08 21.12 20.61 15.96 20.61 12.35C20.61 9.13 18.21 7.82 15.88 7.82C14.36 7.82 13.26 8.53 11.65 8.53Z"
        />
        <g data-part="gleam">
          <path data-fill="cutout" d="M15.66 11.43C16.87 11.5 17.34 12.31 17.12 13.57" />
        </g>
      </g>
      <g data-part="dew" opacity="0">
        <path d="M3.29 12.21L3.59 12.45" />
      </g>
      <g data-part="pip" opacity="0">
        <path d="M3.53 13.86H3.54" />
      </g>
    </AnimatedIcon>
  );
}
