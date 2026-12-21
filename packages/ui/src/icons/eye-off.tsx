import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Eye off. */
export function EyeOffIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="eye-off">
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
