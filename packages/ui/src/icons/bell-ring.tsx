import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Bell ring. */
export function BellRingIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="bell-ring">
      <g data-part="bell">
        <path
          data-fill="solid"
          d="M12 4.76C8.71 4.76 6.76 6.79 6.59 10.47C6.46 13.21 4.87 13.56 4.87 14.58C4.87 15.86 6.12 16.18 12 16.18S19.13 15.86 19.13 14.58C19.13 13.56 17.54 13.21 17.41 10.47C17.24 6.79 15.29 4.76 12 4.76Z"
        />
        <path data-fill="ink" d="M12 2.65V4.7" />
      </g>
      <path data-part="clapper" data-fill="ink" d="M9.91 20.45C10.72 21.84 13.28 21.84 14.09 20.45" />
      <path data-part="left-wave" d="M4.73 3.56C3.37 4.65 2.48 6.2 2.31 8.15" />
      <path data-part="right-wave" d="M19.27 3.56C20.63 4.65 21.52 6.2 21.69 8.15" />
    </AnimatedIcon>
  );
}
