import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Window house. */
export function WindowHouseIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="window-house">
      <g data-part="house">
        <path
          data-fill="solid"
          d="M4.42 11.84V16.29C4.42 19.39 5.75 20.73 8.84 20.73H15.16C18.25 20.73 19.58 19.39 19.58 16.29V11.84"
        />
        <g data-part="roof">
          <path
            data-fill="solid"
            d="M4.42 14.43V9.53L9.48 5.28C10.56 4.37 11.17 4.02 12 4.02C12.83 4.02 13.44 4.37 14.52 5.28L19.58 9.53V14.43M4.42 9.53L2.31 11.3M19.58 9.53L21.69 11.3"
          />
        </g>
        <g data-part="lower-left">
          <path data-fill="cutout" d="M8.86 15.36h1.28v1.28h-1.28Z" />
        </g>
        <g data-part="upper-left">
          <path data-fill="cutout" d="M8.86 10.32h1.28v1.28h-1.28Z" />
        </g>
        <g data-part="upper-right">
          <path data-fill="cutout" d="M13.86 10.32h1.28v1.28h-1.28Z" />
        </g>
        <g data-part="lower-right">
          <path data-fill="cutout" d="M13.86 15.36h1.28v1.28h-1.28Z" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
