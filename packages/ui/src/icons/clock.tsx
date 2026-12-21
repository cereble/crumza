import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Clock. */
export function ClockIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="clock">
      <g data-part="case">
        <path
          data-fill="solid"
          d="M12 2.28C17.85 2.28 21.72 6.15 21.72 12C21.72 17.85 17.85 21.72 12 21.72C6.15 21.72 2.28 17.85 2.28 12C2.28 6.15 6.15 2.28 12 2.28Z"
        />
        <path
          data-fill="hole"
          fill="currentColor"
          stroke="none"
          d="M12 4.1C12.51 4.1 12.66 4.28 12.66 4.84S12.51 5.58 12 5.58S11.34 5.4 11.34 4.84S11.49 4.1 12 4.1ZM19.9 12C19.9 12.51 19.72 12.66 19.16 12.66S18.42 12.51 18.42 12S18.6 11.34 19.16 11.34S19.9 11.49 19.9 12ZM12 19.9C11.49 19.9 11.34 19.72 11.34 19.16S11.49 18.42 12 18.42S12.66 18.6 12.66 19.16S12.51 19.9 12 19.9ZM4.1 12C4.1 11.49 4.28 11.34 4.84 11.34S5.58 11.49 5.58 12S5.4 12.66 4.84 12.66S4.1 12.51 4.1 12Z"
        />
        <path data-part="minute" data-fill="cutout" d="M12 12V7.4" />
        <path data-part="hour" data-fill="cutout" d="M12 12L15.08305 13.78" />
        <circle fill="currentColor" stroke="none" data-fill="hole" cx="12" cy="12" r="1.11" />
      </g>
    </AnimatedIcon>
  );
}
