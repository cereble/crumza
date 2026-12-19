import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Eye. */
export function EyeIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="eye">
      <path
        data-part="almond"
        data-fill="solid"
        d="M2.48 12C2.48 10.1 6.28 4.7 12 4.7S21.52 10.1 21.52 12S17.72 19.3 12 19.3S2.48 13.9 2.48 12Z"
      />
      <path data-part="focus" data-fill="hole" d="M12 9.02a2.98 2.98 0 1 1 0 5.96a2.98 2.98 0 1 1 0-5.96Z" />
      <g data-part="half" opacity="0">
        <path
          data-fill="solid"
          d="M2.61 12.13C2.61 10.96 6.54 7.46 12 7.46S21.39 10.96 21.39 12.13S17.6 17.96 12 17.96S2.61 13.3 2.61 12.13Z"
        />
        <path
          data-fill="hole"
          d="M9.4 11.22Q12 10.76 14.6 11.22C14.76 13.55 13.77 14.79 12 14.79S9.24 13.55 9.4 11.22Z"
        />
      </g>
      <g data-part="narrow" opacity="0">
        <path
          data-fill="solid"
          d="M2.74 12.12C2.74 11.51 7.22 10.15 12 10.15S21.26 11.51 21.26 12.12S17.08 16.81 12 16.81S2.74 12.73 2.74 12.12Z"
        />
        <path
          data-fill="hole"
          fill="currentColor"
          stroke="none"
          d="M9.88 12.72Q12 12.27 14.12 12.72C14.12 14.93 9.88 14.93 9.88 12.72Z"
        />
      </g>
      <path
        data-part="closed"
        opacity="0"
        d="M2.8 11.56C7.65 15.81 16.35 15.81 21.2 11.56M6.4 13.69L5.01 15.61M17.6 13.69L18.99 15.61"
      />
    </AnimatedIcon>
  );
}

/** Eye off. */
export function EyeIcon2(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="eye-2">
      <g data-part="open">
        <path
          data-fill="solid"
          d="M2.48 12C2.48 10.33 6.34 5.46 12 5.46S21.52 10.33 21.52 12S17.66 18.54 12 18.54S2.48 13.67 2.48 12Z"
        />
        <circle data-part="iris" data-fill="hole" cx="12" cy="12" r="3.15" />
      </g>
      <g data-part="blink" opacity="0">
        <path
          data-fill="solid"
          d="M2.68 12C2.68 11.23 6.97 8.23 12 8.23S21.32 11.23 21.32 12S17.03 15.77 12 15.77S2.68 12.77 2.68 12Z"
        />
        <path
          data-fill="hole"
          fill="currentColor"
          stroke="none"
          d="M9.73 10.65Q12 10.09 14.27 10.65C15.38 12.11 14.28 13.77 12 13.77S8.62 12.11 9.73 10.65Z"
        />
      </g>
      <path
        data-part="shut"
        opacity="0"
        d="M3.12 10.7C7.45 15.23 16.55 15.23 20.88 10.7M6.56 13.13 5.19 15.15M17.44 13.13 18.81 15.15"
      />
      <g data-part="slash">
        <path
          data-fill="paper"
          fill="var(--cz-ani-cutout, var(--cz-page, Canvas))"
          stroke="none"
          d="M3.32 6.38 6.38 3.32 20.68 17.62 17.62 20.68Z"
        />
        <path d="M4.08 4.08 19.92 19.92" />
      </g>
    </AnimatedIcon>
  );
}

/** Glasses. */
export function EyeIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="eye-3">
      <g data-part="left">
        <path d="M2.43 12.37 3.38 8.44C3.85 6.61 4.4 6.04 5.88 6.04" />
      </g>
      <g data-part="right">
        <path d="M21.57 12.37 20.62 8.44C20.15 6.61 19.6 6.04 18.12 6.04" />
      </g>
      <g data-part="frame">
        <path d="M10.1 13.64Q12 11.61 13.9 13.64" />
        <path
          data-fill="surface"
          d="M6.15 10.22C9.09 10.22 10.25 11.09 10.25 13.7C10.25 16.71 8.92 18.24 6.32 18.24C3.62 18.24 2.11 16.8 2.11 13.47C2.11 11.09 3.26 10.22 6.15 10.22Z"
        />
        <path
          data-fill="surface"
          d="M17.85 10.22C14.91 10.22 13.75 11.09 13.75 13.7C13.75 16.71 15.08 18.24 17.68 18.24C20.38 18.24 21.89 16.8 21.89 13.47C21.89 11.09 20.74 10.22 17.85 10.22Z"
        />
      </g>
      <g data-part="glint-l" opacity="0">
        <path data-fill="cutout" d="M5.72 14.88 6.76 13.36" />
      </g>
      <g data-part="glint-r" opacity="0">
        <path data-fill="cutout" d="M17.24 14.88 18.28 13.36" />
      </g>
    </AnimatedIcon>
  );
}
