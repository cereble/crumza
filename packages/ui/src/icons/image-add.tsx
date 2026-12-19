import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Image add. */
export function ImageAddIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="image-add">
      <g data-part="photo">
        <path
          data-fill="ink"
          d="M20.2 12.88V15.1C20.2 19.11 19 20.45 14.95 20.45H9.05C5 20.45 3.8 19.11 3.8 15.1V9.18C3.8 5.17 5 3.83 9.05 3.83H10.68"
        />
        <path
          data-fill="solid"
          d="M4.312 18.386L8.53 13.68C9.61 12.48 10.5 12.46 11.63 13.64L13.55 15.61Q14.11 16.18 14.7 15.64L15.48 14.93C16.35 14.13 17.19 14.13 18.11 14.94L20.125 16.631C19.808 19.459 18.433 20.45 14.95 20.45H9.05C6.418 20.45 4.989 19.884 4.312 18.386Z"
        />
      </g>
      <path data-part="light" data-fill="always" d="M7.84 8.55a0.64 0.64 0 1 0 1.28 0 0.64 0.64 0 1 0 -1.28 0Z" />
      <path data-part="add" data-fill="ink" d="M18 3.25V8.75M15.25 6H20.75" />
    </AnimatedIcon>
  );
}
