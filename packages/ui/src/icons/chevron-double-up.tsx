import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Chevron double up. */
export function ChevronDoubleUpIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="chevron-double-up">
      <path
        data-part="lower-right"
        data-fill="ink"
        d="M18.39 18.9c-1.61 -1.57 -3.64 -3.71 -5.24 -4.99c-0.48 -0.384 -0.75 -0.59 -1.15 -0.71"
      />
      <path
        data-part="lower-left"
        data-fill="ink"
        d="M5.61 18.9c1.61 -1.57 3.64 -3.71 5.24 -4.99c0.48 -0.384 0.75 -0.59 1.15 -0.71"
      />
      <path
        data-part="upper-right"
        data-fill="ink"
        d="M18.39 10.8c-1.61 -1.57 -3.64 -3.71 -5.24 -4.99c-0.48 -0.384 -0.75 -0.59 -1.15 -0.71"
      />
      <path
        data-part="upper-left"
        data-fill="ink"
        d="M5.61 10.8c1.61 -1.57 3.64 -3.71 5.24 -4.99c0.48 -0.384 0.75 -0.59 1.15 -0.71"
      />
    </AnimatedIcon>
  );
}
