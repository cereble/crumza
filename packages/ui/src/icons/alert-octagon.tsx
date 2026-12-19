import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Alert octagon. */
export function AlertOctagonIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="alert-octagon">
      <g data-part="plate">
        <path
          data-fill="solid"
          d="M9.4 2.95H14.6C15.5 2.95 15.93 3.13 16.56 3.76L20.24 7.44C20.87 8.07 21.05 8.5 21.05 9.4V14.6C21.05 15.5 20.87 15.93 20.24 16.56L16.56 20.24C15.93 20.87 15.5 21.05 14.6 21.05H9.4C8.5 21.05 8.07 20.87 7.44 20.24L3.76 16.56C3.13 15.93 2.95 15.5 2.95 14.6V9.4C2.95 8.5 3.13 8.07 3.76 7.44L7.44 3.76C8.07 3.13 8.5 2.95 9.4 2.95Z"
        />
        <g data-part="hinge">
          <g data-part="bar">
            <path data-fill="cutout" d="M12 7.64V12.31" />
          </g>
          <circle data-fill="hole" cx="12" cy="16.3" r="1.25" fill="currentColor" stroke="none" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
