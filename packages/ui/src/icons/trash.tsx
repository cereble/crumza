import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Trash. */
export function TrashIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="trash">
      <g data-part="flight" opacity="0">
        <path
          data-part="scrap"
          stroke="none"
          data-fill="always"
          d="M2.13 6.21Q2.04 5.89 2.31 5.79L3.01 5.55Q3.25 5.46 3.57 5.6L4.26 5.85Q4.47 5.95 4.69 5.84L4.96 5.75Q5.25 5.67 5.23 6.02L5.1 7.41Q5.09 7.6 4.89 7.67L4.37 7.87Q4.21 7.94 4 7.86L3.2 7.59Q3.02 7.52 2.81 7.59L2.67 7.63Q2.42 7.71 2.38 7.44Z"
        />
      </g>
      <g data-part="bin">
        <path
          data-fill="surface"
          d="M5.18 7.97H18.82L18.23 16.39C18.01 19.56 16.87 20.62 13.58 20.62H10.42C7.13 20.62 5.99 19.56 5.77 16.39Z"
        />
        <path data-fill="cutout" d="M9.62 11.52L9.88 16.98M14.38 11.52L14.12 16.98" />
        <g data-part="lid">
          <path d="M8.75 7.97V6.99C8.75 4.86 9.58 4.16 11.56 4.16H12.44C14.42 4.16 15.25 4.86 15.25 6.99V7.97" />
          <path data-fill="ink" d="M3.4 7.97H20.6" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
