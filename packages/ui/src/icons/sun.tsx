import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Sun. */
export function SunIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="sun">
      <path
        data-part="dusk"
        data-fill="ink"
        d="M12 19.45L12 21.04M6.73 17.27L5.61 18.39M4.55 12L2.96 12M6.73 6.73L5.61 5.61"
      />
      <path
        data-part="moon"
        data-fill="solid"
        opacity="0"
        d="M11.8 7.65A4.36 4.36 0 1 0 16.35 12.2C13.17 14.11 9.89 10.83 11.8 7.65Z"
      />
      <g data-part="sun">
        <circle data-fill="paper" stroke="none" cx="12" cy="12" r="6.32" />
        <circle data-fill="solid" cx="12" cy="12" r="4.32" />
        <path data-fill="ink" d="M12 4.55L12 2.96M17.27 6.73L18.39 5.61M19.45 12L21.04 12M17.27 17.27L18.39 18.39" />
      </g>
    </AnimatedIcon>
  );
}

/** Sunrise. */
export function SunIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="sun-2">
      <g data-part="sun">
        <path d="M12 7.45V5.45" />
        <circle data-fill="solid" cx="12" cy="14.03" r="3.76" />
      </g>
      <g data-part="west">
        <path d="M6.190 10.941 4.424 10.002M8.611 8.390 7.581 6.676" />
      </g>
      <g data-part="east">
        <path d="M15.389 8.390 16.419 6.676M17.810 10.941 19.576 10.002" />
      </g>
      <g data-part="horizon">
        <path
          data-fill="paper"
          stroke="none"
          d="M2.58 16.1C4.89 16.1 5.52 15.4 7.48 15.4C9.49 15.4 10.15 16.45 12.41 16.45C14.3 16.45 15.28 15.4 17 15.4C18.5 15.4 19.41 16.1 21.42 16.1V21.06H2.58Z"
        />
        <path d="M2.58 16.1C4.89 16.1 5.52 15.4 7.48 15.4C9.49 15.4 10.15 16.45 12.41 16.45C14.3 16.45 15.28 15.4 17 15.4C18.5 15.4 19.41 16.1 21.42 16.1" />
      </g>
      <g data-part="reflection">
        <path d="M6.42 19.94C8.46 19.94 9.25 20.62 11.57 20.62C13.89 20.62 15.06 19.8 17.58 19.8" />
      </g>
    </AnimatedIcon>
  );
}

/** Sun and cloud. */
export function SunIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="sun-3">
      <g data-part="sun">
        <circle data-fill="solid" cx="15.39" cy="9.76" r="2.58" />
        <path d="M11.5 5.73L10.71 4.91M14.8 4.19L14.69 3.06M18.36 5.01L18.96 4.04M20.65 7.84L21.72 7.45M20.72 11.49L21.8 11.84" />
      </g>
      <g data-part="cloud">
        <path
          data-fill="paper"
          stroke="none"
          d="M0.72 15.8C0.89 13.66 2.11 12.29 3.85 11.41C4.94 9.34 6.84 8.54 9.2 8.54C11.36 8.54 13.17 9.31 14.32 10.81C17.07 10.82 18.7 12.95 18.7 15.8Z"
        />
        <path
          data-fill="solid"
          d="M6.18 20.48C3.77 20.48 2.52 19.18 2.52 17.12C2.52 15.29 3.45 14.06 5.45 13.7C5.87 11.87 7.23 10.82 9.2 10.82C11.04 10.82 12.32 11.61 12.98 13.21C15.64 13 17.14 14.33 17.14 16.74C17.14 19.22 15.83 20.48 13.09 20.48Z"
        />
      </g>
    </AnimatedIcon>
  );
}
