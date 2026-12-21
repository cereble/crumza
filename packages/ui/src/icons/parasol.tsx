import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Parasol. */
export function ParasolIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="parasol">
      <path data-part="sand" d="M6.5 21.26C11.46 19.85 17.08 19.72 21.34 21.26" />
      <g data-part="shade">
        <path d="M14.14 20.18L10.51 12.02" />
        <path
          data-fill="solid"
          d="M2.9 15.2C1.52 11.12 3.31 7.68 7.71 5.73S15.85 4.74 17.96 8.5Q18.49 9.42 17.36 9.31C15.96 9.12 14.68 9.69 13.8 10.94Q13.44 11.54 12.74 11.41C11.04 11.24 9.56 11.89 8.56 13.27Q8.18 13.88 7.5 13.75C5.98 13.57 4.71 14.13 3.91 15.3Q3.23 16.21 2.9 15.2Z"
        />
        <path data-fill="cutout" d="M7.67 12.63Q6.43 9.52 6.75 7.41M12.86 10.32Q11.38 7.32 9.6 6.14" />
      </g>
      <path
        data-part="wind"
        opacity="0"
        d="M2.32 5.06Q3.05 4.66 4.08 4.46C5.93 4.11 5.79 1.91 4.06 1.91Q3.46 1.91 3.06 2.31"
      />
    </AnimatedIcon>
  );
}
