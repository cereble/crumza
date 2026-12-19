import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Rotate left. */
export function RotateLeftIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="rotate-left">
      <path
        data-part="selection"
        data-fill="solid"
        d="M7.3 10.57C10.54 10.57 11.15 11.26 11.15 14.22V17.54C11.15 20.5 10.54 21.19 7.3 21.19C4.06 21.19 3.45 20.5 3.45 17.54V14.22C3.45 11.26 4.06 10.57 7.3 10.57Z"
      />
      <g data-part="arrow">
        <path data-fill="ink" d="M20.71 15.95C20.71 9.1 18.12 5.89 11.5 5.89" />
        <path
          data-part="head"
          data-fill="ink"
          d="M14.6 2.77C13.55 3.52 12.55 4.27 11.74 5.03Q10.89 5.89 11.74 6.75C12.55 7.51 13.55 8.26 14.6 9.01"
        />
      </g>
    </AnimatedIcon>
  );
}
