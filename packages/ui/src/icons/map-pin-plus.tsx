import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Map pin plus. */
export function MapPinPlusIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="map-pin-plus">
      <path
        data-part="spot"
        opacity="0"
        d="M4.17 19.02C3.33 19.19 2.75 19.62 2.75 20.29S3.33 21.39 4.17 21.56C5.85 21.9 8.3 22.04 12 22.04S18.15 21.9 19.83 21.56C20.67 21.39 21.25 20.96 21.25 20.29S20.67 19.19 19.83 19.02"
      />
      <path
        data-part="pin"
        data-fill="solid"
        d="M12 3.34C17.24 3.34 19.6 5.71 19.6 10.16C19.6 13.56 17.23 15.95 14.29 18.58C12.59 20.1 11.41 20.1 9.71 18.58C6.77 15.95 4.4 13.56 4.4 10.16C4.4 5.71 6.76 3.34 12 3.34Z"
      />
      <path data-part="plus" data-fill="cutout" d="M8.4 10.55H15.6M12 6.95V14.15" />
    </AnimatedIcon>
  );
}
