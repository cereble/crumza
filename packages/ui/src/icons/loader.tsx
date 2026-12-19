import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Loader. */
export function LoaderIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="loader">
      <path data-part="wake" data-fill="ink" d="M16.5735 4.3884A8.88 8.88 0 0 1 13.6183 20.7313" />
      <path data-part="dash" data-fill="ink" d="M6.7805 19.1841A8.88 8.88 0 0 1 4.3097 16.44" />
      <path
        data-part="bead"
        data-fill="bead"
        d="M5.7209 4.8209C6.4049 4.8209 6.6209 5.0369 6.6209 5.7209S6.4049 6.6209 5.7209 6.6209S4.8209 6.4049 4.8209 5.7209S5.0369 4.8209 5.7209 4.8209Z"
      />
    </AnimatedIcon>
  );
}

/** Orbit. */
export function LoaderIcon3(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="loader-3">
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
