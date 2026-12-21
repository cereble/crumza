import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Set square. */
export function SetSquareIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="set-square">
      <g data-part="square">
        <path
          data-fill="solid"
          d="M3.23 5.76C3.23 3.37 4.17 2.98 5.86 4.67L19.33 18.14C21.02 19.83 20.63 20.77 18.24 20.77H6.43C4.06 20.77 3.23 19.94 3.23 17.57Z"
        />
        <path
          data-fill="hole"
          d="M6.56 11.9Q6.56 9.95 7.94 11.33L12.67 16.06Q14.05 17.44 12.1 17.44H8.03Q6.56 17.44 6.56 15.97Z"
        />
      </g>
      <g data-part="pencil">
        <path
          data-fill="solid"
          d="M14.95 9.05L15.34 6.93Q15.48 6.27 15.96 5.79L18.32 3.43C19.15 2.6 19.57 2.57 20.5 3.5S21.4 4.85 20.57 5.68L18.21 8.04Q17.73 8.52 17.07 8.66Z"
        />
      </g>
    </AnimatedIcon>
  );
}
