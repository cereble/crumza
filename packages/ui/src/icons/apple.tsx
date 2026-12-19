import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Apple. */
export function AppleIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="apple">
      <g data-part="fruit">
        <path d="M12 8.68C12 6.64 11.62 5.16 10.83 4.25C10.36 3.71 9.58 3.3 8.72 3.02" />
        <path
          data-fill="solid"
          d="M12 8.68C10.67 8.68 9.37 7.52 7.58 7.52C4.86 7.52 3.54 9.63 3.67 12.58C3.82 16.15 5.81 21.05 8.97 21.05C10.19 21.05 10.81 20.4 12.02 20.4C13.26 20.4 13.83 21.05 15.03 21.05C18.27 21.05 20.27 16.26 20.33 12.67C20.38 9.58 18.73 7.38 16.11 7.38C14.59 7.38 13.25 8.68 12 8.68Z"
        />
      </g>
      <path data-part="shine" data-fill="cutout" d="M7.13 13.43C6.98 12.19 7.56 11.1 8.5 10.94" />
      <path
        data-part="leaf"
        data-fill="always"
        stroke="none"
        d="M10.83 4.25C12.18 1.87 15.46 1.66 17.39 2.59C17.78 2.78 17.82 3.02 17.51 3.39C15.96 5.24 13.45 5.75 10.83 4.25Z"
      />
    </AnimatedIcon>
  );
}

/** Bitten apple. */
export function AppleIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="apple-2">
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

/** Apple core. */
export function AppleIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="apple-3">
      <g data-part="core">
        <g data-part="stem">
          <path d="M12.05 8.05C11.95 4.89 10.95 3.2 9.04 3.07" />
          <path
            data-part="leaf"
            data-fill="solid"
            d="M11.42 4.74C12.42 2.3 14.25 2.02 17 2.42C16.1 5.31 13.98 5.32 11.42 4.74Z"
          />
        </g>
        <path
          data-fill="solid"
          d="M12.05 8.05C10.72 8.05 9.85 7.24 8.25 7.24C6.48 7.24 5.26 8.02 4.96 9.4C8.16 9.02 9.63 11.88 8.21 13.73C10.28 15.5 9.3 18.23 6.21 18.87C6.65 20.47 8.16 21.21 9.33 21.21C10.65 21.21 11.1 20.58 12.04 20.58C13.03 20.58 13.73 21.21 14.57 21.21C16.39 21.21 17.29 20.17 17.8 18.86C14.55 18.43 13.56 15.34 15.77 13.91C14.25 11.72 15.75 9.24 19.03 9.44C18.68 8.05 17.22 7.21 15.63 7.21C14.13 7.21 13.15 8.05 12.05 8.05Z"
        />
        <path data-part="pip" data-fill="cutout" d="M12.06 13.42Q11.66 14.53 11.96 15.09" />
      </g>
      <path
        data-part="seed"
        opacity="0"
        data-fill="always"
        stroke="none"
        d="M5.15 18.49C4.89 20.61 2.03 20.18 2.59 18.27C2.79 17.58 3.38 17.14 4.46 16.66Q5.23 16.36 5.15 18.49Z"
      />
      <g data-part="shoot" opacity="0">
        <path d="M3.94 18.23Q4.62 15.53 4.03 13.91" />
        <path
          data-part="blade"
          opacity="0"
          data-fill="always"
          stroke="none"
          d="M4.19 15.05C3.72 11.21 5.59 9.76 7.54 10.54C7.62 13.55 6.76 14.9 4.19 15.05Z"
        />
        <path
          data-part="bud"
          opacity="0"
          data-fill="always"
          stroke="none"
          d="M4.38 15.43C2.37 15.25 1.79 14.08 2.02 11.87C3.39 11.81 4.55 13.36 4.38 15.43Z"
        />
      </g>
    </AnimatedIcon>
  );
}
