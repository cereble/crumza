import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Sun. */
export function SunIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="sun">
      <path
        data-part="dusk"
        data-fill="ink"
        d="M12 19.45L12 21.04M6.73 17.27L5.61 18.39M4.55 12L2.96 12M6.73 6.73L5.61 5.61"
      />
      <path
        data-part="moon"
        data-fill="solid"
        opacity="0"
        d="M11.8 7.65A4.36 4.36 0 1 0 16.35 12.2C13.17 14.11 9.89 10.83 11.8 7.65Z"
      />
      <g data-part="sun">
        <circle data-fill="paper" stroke="none" cx="12" cy="12" r="6.32" />
        <circle data-fill="solid" cx="12" cy="12" r="4.32" />
        <path data-fill="ink" d="M12 4.55L12 2.96M17.27 6.73L18.39 5.61M19.45 12L21.04 12M17.27 17.27L18.39 18.39" />
      </g>
    </AnimatedIcon>
  );
}
