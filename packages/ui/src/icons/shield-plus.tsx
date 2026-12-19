import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Shield plus. */
export function ShieldPlusIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="shield-plus">
      <g data-part="shield">
        <path
          data-fill="solid"
          d="M3.73 9.04C3.73 6.35 3.93 5.16 6.47 4.92C9.96 4.59 10.33 2.94 12 2.94S14.04 4.59 17.53 4.92C20.07 5.16 20.27 6.35 20.27 9.04C20.27 14.04 19.05 16.98 13.99 20.24Q12 21.56 10.01 20.24C4.95 16.98 3.73 14.04 3.73 9.04Z"
        />
        <g data-part="mark">
          <path data-fill="cutout" d="M12 11.5H8.45" />
          <path data-part="tail" data-fill="cutout" d="M12 11.5H15.55" />
          <path data-part="stem" data-fill="cutout" d="M12 7.95V15.05" />
        </g>
      </g>
    </AnimatedIcon>
  );
}
