import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Flag. */
export function FlagIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="flag">
      <g data-part="banner">
        <path
          data-fill="solid"
          d="M4.15 21.4V5.64C4.15 3.76 5.74 2.92 8.43 2.92C11.7 2.92 13.08 4.93 16.63 4.93C17.84 4.93 18.83 4.39 19.64 4.65C20.35 4.88 20.57 5.48 20.57 6.64V13.63C20.57 15.68 19.05 16.36 16.63 16.36C13.23 16.36 11.77 14.35 8.43 14.35C6.93 14.35 5.4 14.87 4.15 15.72"
        />
        <g data-part="check" opacity="0">
          <path data-fill="cutout" d="M8.06 8.68C9.48 9.63 9.95 11.22 11.04 11.41C12.44 11.65 13.45 9.47 16.27 8.06" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
