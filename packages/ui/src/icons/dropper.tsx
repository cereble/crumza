import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Dropper. */
export function DropperIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="dropper">
      <path
        data-part="sample"
        stroke="none"
        fill="currentColor"
        d="M10 17.2C10.47 17.2 12.3 19.12 12.3 20.19C12.3 21.45 11.39 22.25 10 22.25S7.7 21.45 7.7 20.19C7.7 19.12 9.53 17.2 10 17.2Z"
      />
      <g data-part="dropper">
        <g transform="rotate(21 10 14.63)">
          <path
            data-part="plunger"
            data-fill="solid"
            d="M7.16 7.74V6.04C7.16 3.83 8.03 2.64 10 2.64S12.84 3.83 12.84 6.04V7.74"
          />
          <path d="M7.16 8.1V10.77C7.16 12.75 8.53 12.77 9.43 14.21Q10 15.05 10.57 14.21C11.47 12.77 12.84 12.75 12.84 10.77V8.1" />
          <path data-fill="ink" d="M5.12 8.1H14.88" />
          <path
            data-part="level"
            stroke="none"
            fill="currentColor"
            opacity="0"
            d="M9.06 10.76C9.06 10.24 9.37 10.41 10 10.41S10.94 10.24 10.94 10.76C10.94 11.49 10.68 11.93 10 11.93S9.06 11.49 9.06 10.76Z"
          />
        </g>
      </g>
    </AnimatedIcon>
  );
}
