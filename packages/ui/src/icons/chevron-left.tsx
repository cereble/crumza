import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Chevron left. */
export function ChevronLeftIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="chevron-left">
      <path
        data-part="top"
        data-fill="ink"
        d="M15 5.36c-1.68 1.67 -4 3.81 -5.32 5.38c-0.44 0.52 -0.65 0.82 -0.78 1.26"
      />
      <path
        data-part="bottom"
        data-fill="ink"
        d="M15 18.64c-1.68 -1.67 -4 -3.81 -5.32 -5.38c-0.44 -0.52 -0.65 -0.82 -0.78 -1.26"
      />
    </AnimatedIcon>
  );
}
