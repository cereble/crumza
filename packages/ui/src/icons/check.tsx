import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Check. */
export function CheckIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="check">
      <g data-part="tick">
        <path data-fill="ink" d="M5.75 14.08L8.14 16.47Q8.86 17.19 9.38 17.19Q9.92 17.19 10.64 16.47L15.83 11.28" />
        <path data-part="short" data-fill="ink" d="M3.86 12.19L6.3 14.63" />
        <path data-part="long" data-fill="ink" d="M15 12.11L20.6 6.51" />
      </g>
    </AnimatedIcon>
  );
}
