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

/** Chevron double down. */
export function ChevronDownIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="chevron-down-3">
      <path
        data-part="upper-left"
        data-fill="ink"
        d="M5.61 5.1c1.61 1.57 3.64 3.71 5.24 4.99c.48 .384 .75 .59 1.15 .71"
      />
      <path
        data-part="upper-right"
        data-fill="ink"
        d="M18.39 5.1c-1.61 1.57 -3.64 3.71 -5.24 4.99c-.48 .384 -.75 .59 -1.15 .71"
      />
      <path
        data-part="lower-left"
        data-fill="ink"
        d="M5.61 13.2c1.61 1.57 3.64 3.71 5.24 4.99c.48 .384 .75 .59 1.15 .71"
      />
      <path
        data-part="lower-right"
        data-fill="ink"
        d="M18.39 13.2c-1.61 1.57 -3.64 3.71 -5.24 4.99c-.48 .384 -.75 .59 -1.15 .71"
      />
    </AnimatedIcon>
  );
}
