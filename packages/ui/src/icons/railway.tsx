import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Railway. */
export function RailwayIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="railway">
      <path d="M2.22 20.94H21.78" />
      <g data-part="link">
        <path d="M9.79 12.76H12.63" />
      </g>
      <g data-part="wagon">
        <circle data-fill="always" stroke="none" cx="6.02" cy="18.43" r="2.04" />
        <path
          data-fill="solid"
          d="M5.02 7.22H7.03C8.78 7.22 9.45 7.97 9.45 9.72V13.45C9.45 15.2 8.78 15.95 7.03 15.95H5.02C3.27 15.95 2.58 15.2 2.58 13.45V9.72C2.58 7.97 3.27 7.22 5.02 7.22Z"
        />
        <path data-fill="cutout" d="M6.02 10.91v1.29" />
      </g>
      <g data-part="engine">
        <g data-part="arm">
          <path d="M15.5 7.16 12.81 3.86Q12.17 3.08 11.16 2.84" />
          <g data-part="contact">
            <path d="M11.16 2.84H7.59" />
          </g>
        </g>
        <circle data-fill="always" stroke="none" cx="17.16" cy="18.43" r="2.04" />
        <path
          data-fill="solid"
          d="M12.97 10.04C12.97 8.04 13.72 7.22 15.57 7.22C17.24 7.22 18.48 7.83 19.46 9.55L20.44 11.27C21.09 12.41 21.35 13.02 21.35 13.86C21.35 15.28 20.63 15.95 19.02 15.95H15.59C13.7 15.95 12.97 15.22 12.97 13.34Z"
        />
        <path data-fill="cutout" d="M16.38 11.08 16.98 12.14" />
      </g>
    </AnimatedIcon>
  );
}
