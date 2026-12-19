import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Chevron right. */
export function ChevronRightIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="chevron-right">
      <path
        data-part="bottom"
        data-fill="ink"
        d="M9 18.64c1.68 -1.67 4 -3.81 5.32 -5.38c0.44 -0.52 0.65 -0.82 0.78 -1.26"
      />
      <path data-part="top" data-fill="ink" d="M9 5.36c1.68 1.67 4 3.81 5.32 5.38c0.44 0.52 0.65 0.82 0.78 1.26" />
    </AnimatedIcon>
  );
}
