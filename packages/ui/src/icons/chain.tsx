import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Chain. */
export function ChainIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="chain">
      <g data-part="coupling">
        <path
          data-part="left"
          data-fill="ink"
          d="M6.69 7.36C4.17 7.47 2.81 8.91 2.81 12C2.81 15.16 4.32 16.62 7.56 16.62H9.31C12.21 16.62 14.01 15.14 14.01 12.18V11.47"
        />
        <path
          data-part="right"
          data-fill="ink"
          d="M17.31 16.64C19.83 16.53 21.19 15.09 21.19 12C21.19 8.84 19.68 7.38 16.44 7.38H14.69C11.79 7.38 9.99 8.86 9.99 11.82V12.53"
        />
      </g>
    </AnimatedIcon>
  );
}
