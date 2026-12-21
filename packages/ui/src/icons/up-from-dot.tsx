import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Up from dot. */
export function UpFromDotIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="up-from-dot">
      <g data-part="pin">
        <circle data-fill="solid" cx="12" cy="19.31" r="2.31" />
      </g>
      <g data-part="dart">
        <path
          data-fill="ink"
          d="M17.68 9.68Q15.82 7.21 13.69 5.13C12.32 3.79 11.68 3.79 10.31 5.13Q8.18 7.21 6.32 9.68M12 4.36V13.45"
        />
      </g>
    </AnimatedIcon>
  );
}
