import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Egg. */
export function EggIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="egg">
      <g data-part="cap">
        <path
          data-fill="solid"
          d="M4.77 13.11C4.77 9.44 7.96 3.71 12 3.71C16.04 3.71 19.23 9.44 19.23 13.11L16.66 12.09Q16 11.83 15.47 12.2L13.66 13.47Q13 13.93 12.3 13.46L10.65 12.36Q10.02 11.94 9.24 12.11L4.77 13.11Z"
        />
        <path data-fill="cutout" d="M9.48 9.16Q10.07 7.91 11.26 7.25" />
      </g>
      <g data-part="cup">
        <path
          data-fill="solid"
          stroke="none"
          d="M4.77 13.11C4.77 17.48 7.54 20.21 12 20.21C16.46 20.21 19.23 17.48 19.23 13.11L16.66 12.09Q16 11.83 15.47 12.2L13.66 13.47Q13 13.93 12.3 13.46L10.65 12.36Q10.02 11.94 9.24 12.11L4.77 13.11Z"
        />
        <path d="M4.77 13.11C4.77 17.48 7.54 20.21 12 20.21C16.46 20.21 19.23 17.48 19.23 13.11" />
      </g>
      <path
        data-part="lip"
        opacity="0"
        d="M19.23 13.11L16.66 12.09Q16 11.83 15.47 12.2L13.66 13.47Q13 13.93 12.3 13.46L10.65 12.36Q10.02 11.94 9.24 12.11L4.77 13.11"
      />
    </AnimatedIcon>
  );
}
