import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** User check. */
export function UserCheckIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="user-check">
      <g data-part="head">
        <path
          data-fill="solid"
          d="M9 2.8C11.63 2.8 12.54 3.94 12.54 6.26C12.54 8.77 11.11 10.32 9 10.32S5.46 8.77 5.46 6.26C5.46 3.94 6.37 2.8 9 2.8Z"
        />
      </g>
      <g data-part="shoulders">
        <path
          data-fill="solid"
          d="M9 14.28C13.4 14.28 15.74 16.03 15.74 18.95C15.74 20.51 15.07 21.14 13.41 21.14H4.59C2.93 21.14 2.26 20.51 2.26 18.95C2.26 16.03 4.6 14.28 9 14.28Z"
        />
      </g>
      <g data-part="check">
        <path data-fill="ink" d="M16.54 8.29L17.82 9.63Q18.48 10.32 19.04 9.55L21.59 6.04" />
      </g>
    </AnimatedIcon>
  );
}
