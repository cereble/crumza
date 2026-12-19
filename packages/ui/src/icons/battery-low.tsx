import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Battery low. */
export function BatteryLowIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="battery-low">
      <g data-part="body">
        <path
          data-fill="solid"
          d="M5.96 6.45H14.4C17.22 6.45 18.2 7.43 18.2 10.25V13.75C18.2 16.57 17.22 17.55 14.4 17.55H5.96C3.14 17.55 2.16 16.57 2.16 13.75V10.25C2.16 7.43 3.14 6.45 5.96 6.45Z"
        />
        <path d="M21.54 10.31V13.69" />
      </g>
      <path data-part="bar" data-fill="cutout" d="M6.16 10.31V13.69" />
      <circle
        data-part="dot"
        data-fill="hole"
        fill="currentColor"
        stroke="none"
        opacity="0"
        cx="12"
        cy="17.14"
        r="1.18"
      />
    </AnimatedIcon>
  );
}
