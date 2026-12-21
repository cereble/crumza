import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Double bolt. */
export function DoubleBoltIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="double-bolt">
      <g data-part="leader">
        <path
          data-fill="solid"
          d="M9.28 2.47C9.92 1.72 10.58 1.97 10.26 2.92L8.97 6.84C8.72 7.6 9.3 8.35 10.11 8.35H10.46C11.66 8.35 11.94 9.02 11.15 9.95L4.56 17.65C3.92 18.4 3.26 18.15 3.58 17.2L4.87 13.28C5.12 12.52 4.54 11.77 3.73 11.77H3.38C2.18 11.77 1.9 11.1 2.69 10.17L9.28 2.47Z"
        />
      </g>
      <g data-part="echo">
        <path
          data-fill="solid"
          d="M19.44 6.35C20.08 5.6 20.74 5.85 20.42 6.8L19.13 10.72C18.88 11.48 19.46 12.23 20.27 12.23H20.62C21.82 12.23 22.1 12.9 21.31 13.83L14.72 21.53C14.08 22.28 13.42 22.03 13.74 21.08L15.03 17.16C15.28 16.4 14.7 15.65 13.89 15.65H13.54C12.34 15.65 12.06 14.98 12.85 14.05L19.44 6.35Z"
        />
      </g>
    </AnimatedIcon>
  );
}
