import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Shapes. */
export function ShapesIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="shapes">
      <path
        data-part="tile"
        data-fill="solid"
        d="M5.54 13.8H7.76C9.57 13.8 10.2 14.43 10.2 16.24V18.46C10.2 20.27 9.57 20.9 7.76 20.9H5.54C3.73 20.9 3.1 20.27 3.1 18.46V16.24C3.1 14.43 3.73 13.8 5.54 13.8Z"
      />
      <circle data-part="ball" data-fill="solid" cx="17.35" cy="17.35" r="3.66" />
      <path
        data-part="peak"
        data-fill="solid"
        d="M10.54 3.78C11.45 2.21 12.55 2.21 13.46 3.78L16 8.17C16.78 9.55 16.35 10.3 14.73 10.3H9.27C7.65 10.3 7.22 9.55 8 8.17Z"
      />
    </AnimatedIcon>
  );
}
