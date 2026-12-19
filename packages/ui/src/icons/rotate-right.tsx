import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Rotate right. */
export function RotateRightIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="rotate-right">
      <path
        data-part="selection"
        data-fill="solid"
        d="M16.7 10.57C13.46 10.57 12.85 11.26 12.85 14.22V17.54C12.85 20.5 13.46 21.19 16.7 21.19C19.94 21.19 20.55 20.5 20.55 17.54V14.22C20.55 11.26 19.94 10.57 16.7 10.57Z"
      />
      <g data-part="arrow">
        <path data-fill="ink" d="M3.29 15.95C3.29 9.1 5.88 5.89 12.5 5.89" />
        <path
          data-part="head"
          data-fill="ink"
          d="M9.4 2.77C10.45 3.52 11.45 4.27 12.26 5.03Q13.11 5.89 12.26 6.75C11.45 7.51 10.45 8.26 9.4 9.01"
        />
      </g>
    </AnimatedIcon>
  );
}
