import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Orbit. */
export function OrbitIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="orbit">
      <path data-part="rim" data-fill="ink" d="M21.9386 14.2945A10.2 10.2 0 1 1 13.2431 1.876" />
      <path data-part="gate" d="M10.1402 7.5099A4.86 4.86 0 0 1 15.5832 15.2834" />
      <path
        data-part="planet"
        data-fill="always"
        stroke="none"
        fill="currentColor"
        d="M12 10.67C12.8179 10.67 13.33 11.1821 13.33 12S12.8179 13.33 12 13.33S10.67 12.8179 10.67 12S11.1821 10.67 12 10.67Z"
      />
    </AnimatedIcon>
  );
}
