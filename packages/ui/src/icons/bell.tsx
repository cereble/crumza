import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Bell. */
export function BellIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="bell">
      <g data-part="suspension">
        <path d="M12 2.52V4" />
        <g data-part="dome">
          <path
            data-fill="solid"
            d="M12 4.16C8.23 4.16 5.9 6.49 5.68 10.15C5.49 13.2 3.46 13.24 3.46 15.18C3.46 16.86 5.12 17.28 12 17.28S20.54 16.86 20.54 15.18C20.54 13.24 18.51 13.2 18.32 10.15C18.1 6.49 15.77 4.16 12 4.16Z"
          />
          <g data-part="reflection">
            <path data-fill="cutout" d="M8.94 9.52C9.14 8.38 9.93 7.62 11.05 7.39" />
          </g>
          <g data-part="clapper">
            <path data-fill="ink" d="M9.64 20.4C10.57 22.17 13.43 22.17 14.36 20.4" />
          </g>
        </g>
      </g>
    </AnimatedIcon>
  );
}
