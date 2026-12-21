import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Dashboard window. */
export function DashboardWindowIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="dashboard-window">
      <g data-part="frame">
        <path
          data-fill="solid"
          d="M7.05 3.3H16.95C20.083 3.3 21.4 4.617 21.4 7.75V16.25C21.4 19.383 20.083 20.7 16.95 20.7H7.05C3.917 20.7 2.6 19.383 2.6 16.25V7.75C2.6 4.617 3.917 3.3 7.05 3.3Z"
        />
        <g data-part="rail">
          <path data-fill="cutout" strokeLinecap="butt" d="M8.46 3.3V20.7" />
          <path data-fill="cutout" stroke="none" strokeLinecap="butt" d="M8.46 2.21V4M8.46 20V21.79" />
        </g>
        <g data-part="row">
          <path data-part="joint" data-fill="cutout" strokeLinecap="butt" d="M8.46 9.54H21.4" />
          <path data-fill="cutout" stroke="none" strokeLinecap="butt" d="M21.18 9.54H22.42" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
