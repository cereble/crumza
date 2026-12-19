import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Hash. */
export function HashIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="hash">
      <path data-part="left" data-fill="ink" d="M10.451 4.03Q8.405 11.954 7.3 20.063" />
      <path data-part="right" data-fill="ink" d="M16.7 3.937Q15.595 12.046 13.549 19.97" />
      <path data-part="upper" data-fill="ink" d="M4.47 8.8Q12.64 8.32 20.81 8.8" />
      <path data-part="lower" data-fill="ink" d="M3.19 15.2Q11.36 15.68 19.53 15.2" />
    </AnimatedIcon>
  );
}
