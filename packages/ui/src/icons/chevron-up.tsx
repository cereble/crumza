import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Chevron up. */
export function ChevronUpIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="chevron-up">
      <path
        data-part="right"
        data-fill="ink"
        d="M18.64 15c-1.67 -1.68 -3.81 -4 -5.38 -5.32c-0.52 -0.44 -0.82 -0.65 -1.26 -0.78"
      />
      <path
        data-part="left"
        data-fill="ink"
        d="M5.36 15c1.67 -1.68 3.81 -4 5.38 -5.32c0.52 -0.44 0.82 -0.65 1.26 -0.78"
      />
    </AnimatedIcon>
  );
}
