import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Thermometer. */
export function ThermometerIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="thermometer">
      <g data-part="vial">
        <path
          data-fill="solid"
          d="M6.46 6.18C6.46 3.66 7.57 2.38 9.75 2.38C11.93 2.38 13.04 3.66 13.04 6.18V11.4C13.04 12.16 13.18 12.49 13.7 13.13C14.51 14.13 14.83 15.09 14.83 16.69C14.83 19.71 12.9 21.62 9.75 21.62C6.6 21.62 4.67 19.71 4.67 16.69C4.67 15.09 4.99 14.13 5.8 13.13C6.32 12.49 6.46 12.16 6.46 11.4Z"
        />
        <circle data-fill="hole" cx="9.75" cy="16.78" r="1.17" />
        <path data-fill="cutout" d="M9.75 16.78V11.48" />
        <g data-part="level">
          <path data-fill="cutout" d="M9.75 8.25V14.56" />
        </g>
        <g data-part="high">
          <path d="M16.72 5.25H19.69" />
        </g>
        <g data-part="middle">
          <path d="M16.72 8.25H18.24" />
        </g>
        <g data-part="low">
          <path d="M16.72 11.25H19.69" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
