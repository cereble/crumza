import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Right from dot. */
export function RightFromDotIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="right-from-dot">
      <g data-part="pin">
        <circle data-fill="solid" cx="4.69" cy="12" r="2.31" />
      </g>
      <g data-part="dart">
        <path
          data-fill="ink"
          d="M14.32 6.32Q16.79 8.18 18.87 10.31C20.21 11.68 20.21 12.32 18.87 13.69Q16.79 15.82 14.32 17.68M19.64 12H10.55"
        />
      </g>
    </AnimatedIcon>
  );
}
