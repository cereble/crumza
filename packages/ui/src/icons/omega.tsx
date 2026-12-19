import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Omega. */
export function OmegaIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="omega">
      <path
        data-part="bowl"
        data-fill="ink"
        d="M9.22 20.04V18.5C9.22 17.31 9.01 17.05 8.14 16.57C5.62 15.18 4.44 13.25 4.44 10.43C4.44 6.43 7.34 3.94 12 3.94S19.56 6.43 19.56 10.43C19.56 13.25 18.38 15.18 15.86 16.57C14.99 17.05 14.78 17.31 14.78 18.5V20.04"
      />
      <path data-part="left" data-fill="ink" d="M9.22 20.04H5.5Q4.08 20.04 3.7 19.07" />
      <path data-part="right" data-fill="ink" d="M14.78 20.04H18.5Q19.92 20.04 20.3 19.07" />
    </AnimatedIcon>
  );
}
