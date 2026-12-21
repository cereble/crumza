import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Lock keyhole. */
export function LockKeyholeIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="lock-keyhole">
      <g data-part="body">
        <g data-part="shackle">
          <path data-fill="ink" d="M7.63 9.25V7.22C7.63 4.31 9.15 2.76 12 2.76S16.37 4.31 16.37 7.22V9.25" />
        </g>
        <path
          data-fill="solid"
          d="M9.18 9.48H14.82C18.47 9.48 19.73 10.74 19.73 14.39V16.35C19.73 20 18.47 21.26 14.82 21.26H9.18C5.53 21.26 4.27 20 4.27 16.35V14.39C4.27 10.74 5.53 9.48 9.18 9.48Z"
        />
        <g data-part="keyhole">
          <circle data-fill="hole" cx="12" cy="14.33" r="1.59" />
          <path data-fill="cutout" d="M12 15.92V18" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
