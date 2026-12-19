import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Lock open. */
export function LockOpenIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="lock-open">
      <g data-part="body">
        <g data-part="latch">
          <path
            data-fill="ink"
            d="M7.75 10.46L6.949 8.726C5.674 5.967 6.423 3.869 9.11 2.627S13.88 2.175 15.155 4.934L15.956 6.668"
          />
        </g>
        <path
          data-fill="solid"
          d="M9.37 10.76H15.17C18.77 10.76 20.07 12.06 20.07 15.66V17.35C20.07 20.95 18.77 22.25 15.17 22.25H9.37C5.77 22.25 4.47 20.95 4.47 17.35V15.66C4.47 12.06 5.77 10.76 9.37 10.76Z"
        />
        <g data-part="keyhole">
          <path data-fill="cutout" d="M10.795 16.505H13.745" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
