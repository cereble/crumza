import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Chevron double left. */
export function ChevronDoubleLeftIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="chevron-double-left">
      <path
        data-part="rear-top"
        data-fill="ink"
        d="M18.9 5.61c-1.57 1.61 -3.71 3.64 -4.99 5.24c-0.384 0.48 -0.59 0.75 -0.71 1.15"
      />
      <path
        data-part="rear-bottom"
        data-fill="ink"
        d="M18.9 18.39c-1.57 -1.61 -3.71 -3.64 -4.99 -5.24c-0.384 -0.48 -0.59 -0.75 -0.71 -1.15"
      />
      <path
        data-part="front-top"
        data-fill="ink"
        d="M10.8 5.61c-1.57 1.61 -3.71 3.64 -4.99 5.24c-0.384 0.48 -0.59 0.75 -0.71 1.15"
      />
      <path
        data-part="front-bottom"
        data-fill="ink"
        d="M10.8 18.39c-1.57 -1.61 -3.71 -3.64 -4.99 -5.24c-0.384 -0.48 -0.59 -0.75 -0.71 -1.15"
      />
    </AnimatedIcon>
  );
}
