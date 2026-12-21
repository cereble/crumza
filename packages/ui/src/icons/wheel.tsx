import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Wheel. */
export function WheelIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="wheel">
      <g data-part="frame">
        <path d="M4.48 16.65C4.04 9.55 7.44 5.08 14.7 5.08M8.08 3.49Q9.19 3.23 10.46 3.28M8.9 3.343 9.76 5.97" />
        <path d="M14.7 7.79V5.08C14.7 3.54 15.11 3.08 16.44 3.08H17.52" />
        <circle data-fill="solid" cx="4.48" cy="18.59" r="1.94" />
        <circle data-fill="solid" cx="14.7" cy="14.16" r="6.37" />
      </g>
      <g data-part="spokes">
        <path
          data-fill="cutout"
          d="M14.7 14.16Q15.177 12.094 16.160 10.880M14.7 14.16Q16.250 15.606 16.810 17.064M14.7 14.16Q12.673 14.780 11.130 14.535"
        />
      </g>
    </AnimatedIcon>
  );
}
