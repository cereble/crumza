import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Tent. */
export function TentIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="tent">
      <g data-part="left">
        <path
          data-fill="solid"
          d="M12 6.12Q7.02 14.14 4.29 17.95C3 19.8 3.43 20.52 5.43 20.42L7.09 20.33C8.21 20.27 8.52 19.86 8.91 18.75C10.21 14.96 11.86 13.21 11.93 10.07Z"
        />
        <path d="M14.06 2.81 12 6.12" />
      </g>
      <g data-part="right">
        <path
          data-fill="solid"
          d="M12 6.12Q16.98 14.14 19.71 17.95C21 19.8 20.57 20.52 18.57 20.42L16.91 20.33C15.79 20.27 15.48 19.86 15.09 18.75C13.79 14.96 12.14 13.21 12.07 10.07Z"
        />
        <path d="M9.94 2.81 12 6.12" />
      </g>
    </AnimatedIcon>
  );
}
