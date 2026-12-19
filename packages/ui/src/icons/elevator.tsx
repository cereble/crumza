import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Elevator. */
export function ElevatorIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="elevator">
      <path data-part="up" data-fill="ink" d="M4.5 5.39L6.23 3.66C6.99 2.9 7.61 2.9 8.37 3.66L10.1 5.39" />
      <path data-part="down" data-fill="ink" d="M13.9 3.09L15.63 4.82C16.39 5.58 17.01 5.58 17.77 4.82L19.5 3.09" />
      <path
        data-fill="solid"
        d="M7.36 9.1H16.64C20.12 9.1 21.18 10.2 21.18 13.46V17.04C21.18 20.39 20.06 21.4 16.64 21.4H7.36C3.94 21.4 2.82 20.39 2.82 17.04V13.46C2.82 10.2 3.88 9.1 7.36 9.1Z"
      />
      <g data-part="rider" opacity="0">
        <circle data-fill="hole" stroke="none" fill="currentColor" cx="12" cy="12.94" r="1.32" />
        <path
          data-fill="hole"
          stroke="none"
          fill="currentColor"
          d="M9.52 18.12C9.52 16.65 10.31 15.72 12 15.72S14.48 16.65 14.48 18.12C14.48 18.93 14.01 19.03 12 19.03S9.52 18.93 9.52 18.12Z"
        />
      </g>
      <path data-part="left" data-fill="cutout" d="M12 10.28V20.22" />
      <path data-part="right" data-fill="cutout" d="M12 10.28V20.22" />
    </AnimatedIcon>
  );
}
