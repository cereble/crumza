import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Home plus. */
export function HomePlusIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="home-plus">
      <path
        data-part="base"
        data-fill="solid"
        d="M3.49 12.82V16.63C3.49 19.87 4.58 20.96 7.87 20.96H16.13C19.42 20.96 20.51 19.87 20.51 16.63V12.82"
      />
      <path
        data-part="roof"
        data-fill="solid"
        d="M3.49 15.2V11.28C3.49 9.98 3.98 9.22 5.51 7.96L9.36 4.84C11.41 3.18 12.59 3.18 14.64 4.84L18.49 7.96C20.02 9.22 20.51 9.98 20.51 11.28V15.2"
      />
      <path data-part="west" data-fill="cutout" d="M8.78 13.52H13.01" />
      <path data-part="east" data-fill="cutout" d="M15.22 13.52H10.99" />
      <path data-part="north" data-fill="cutout" d="M12 10.3V14.53" />
      <path data-part="south" data-fill="cutout" d="M12 16.74V12.51" />
    </AnimatedIcon>
  );
}
