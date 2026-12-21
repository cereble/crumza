import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Crosshairs. */
export function CrosshairsIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="crosshairs">
      <path
        data-part="frame"
        data-fill="solid"
        d="M12 4.82c4.48 0 7.18 2.7 7.18 7.18s-2.7 7.18 -7.18 7.18 -7.18 -2.7 -7.18 -7.18 2.7 -7.18 7.18 -7.18Z"
      />
      <path data-part="vertical" d="M12 2.18V4.38M12 19.62V21.82" />
      <path data-part="horizontal" d="M2.18 12H4.38M19.62 12H21.82" />
      <path
        data-part="point"
        data-fill="hole"
        fill="currentColor"
        stroke="none"
        d="M12 9.98c1.26 0 2.02 0.76 2.02 2.02s-0.76 2.02 -2.02 2.02 -2.02 -0.76 -2.02 -2.02 0.76 -2.02 2.02 -2.02Z"
      />
    </AnimatedIcon>
  );
}
