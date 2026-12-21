import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Cloud snow. */
export function CloudSnowIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cloud-snow">
      <path
        data-part="canopy"
        data-fill="solid"
        d="M8.05 12.51C4.98 12.51 3.43 11.34 3.43 9.1C3.43 7.08 4.53 5.96 6.47 5.72C7.65 5.57 7.79 5.51 8.45 4.6C9.34 3.37 10.46 2.92 12.49 2.92C14.79 2.92 16.04 3.68 16.86 5.51C17.25 6.37 17.43 6.51 18.36 6.76C19.95 7.18 20.57 8.01 20.57 9.52C20.57 11.61 19.26 12.51 16.2 12.51Z"
      />
      <path data-part="star" d="M12 15.88V21.48M9.575 17.28L14.425 20.08M9.575 20.08L14.425 17.28" />
      <circle data-part="west" data-fill="always" stroke="none" cx="4.68" cy="17.38" r="1.21" />
      <circle data-part="east" data-fill="always" stroke="none" cx="19.32" cy="17.38" r="1.21" />
    </AnimatedIcon>
  );
}
