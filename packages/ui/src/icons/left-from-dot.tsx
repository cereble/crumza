import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Left from dot. */
export function LeftFromDotIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="left-from-dot">
      <g data-part="pin">
        <circle data-fill="solid" cx="19.31" cy="12" r="2.31" />
      </g>
      <g data-part="dart">
        <path
          data-fill="ink"
          d="M9.68 6.32Q7.21 8.18 5.13 10.31C3.79 11.68 3.79 12.32 5.13 13.69Q7.21 15.82 9.68 17.68M4.36 12H13.45"
        />
      </g>
    </AnimatedIcon>
  );
}
