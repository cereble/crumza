import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Chevron down. */
export function ChevronDownIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="chevron-down">
      <g data-part="point">
        <path data-part="left" data-fill="ink" d="M5.36 9c1.67 1.68 3.81 4 5.38 5.32c.52 .44 .82 .65 1.26 .78" />
        <path
          data-part="right"
          data-fill="ink"
          d="M18.64 9c-1.67 1.68 -3.81 4 -5.38 5.32c-.52 .44 -.82 .65 -1.26 .78"
        />
      </g>
    </AnimatedIcon>
  );
}
