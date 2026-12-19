import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Text align justify. */
export function TextAlignJustifyIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="text-align-justify">
      <path data-part="lead" data-fill="ink" d="M3.6 4.2h16.8" />
      <path data-part="body" data-fill="ink" d="M3.6 9.4h16.8" />
      <path data-part="line" data-fill="ink" d="M3.6 14.6h16.8" />
      <path data-part="tail" data-fill="ink" d="M3.6 19.8h8.4" />
      <path
        data-part="margins"
        data-fill="ink"
        opacity="0"
        d="M2.83 3.45q-0.31 .62 -0.31 2.5V18.05q0 1.88 0.31 2.5M21.17 3.45q0.31 .62 0.31 2.5V18.05q0 1.88 -0.31 2.5"
      />
    </AnimatedIcon>
  );
}
