import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Chevron double right. */
export function ChevronDoubleRightIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="chevron-double-right">
      <path
        data-part="rear-bottom"
        data-fill="ink"
        d="M5.1 18.39c1.57 -1.61 3.71 -3.64 4.99 -5.24c0.384 -0.48 0.59 -0.75 0.71 -1.15"
      />
      <path
        data-part="rear-top"
        data-fill="ink"
        d="M5.1 5.61c1.57 1.61 3.71 3.64 4.99 5.24c0.384 0.48 0.59 0.75 0.71 1.15"
      />
      <path
        data-part="front-bottom"
        data-fill="ink"
        d="M13.2 18.39c1.57 -1.61 3.71 -3.64 4.99 -5.24c0.384 -0.48 0.59 -0.75 0.71 -1.15"
      />
      <path
        data-part="front-top"
        data-fill="ink"
        d="M13.2 5.61c1.57 1.61 3.71 3.64 4.99 5.24c0.384 0.48 0.59 0.75 0.71 1.15"
      />
    </AnimatedIcon>
  );
}
