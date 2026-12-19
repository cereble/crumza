import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Basketball. */
export function BasketballIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="basketball">
      <path data-part="ball" data-fill="solid" d="M3.35 12a8.65 8.65 0 1 0 17.3 0a8.65 8.65 0 1 0-17.3 0Z" />
      <path
        data-part="seams"
        data-fill="cutout"
        d="M9.74 5.06L14.26 18.94M5.06 14.26L18.94 9.74M5.17 9.28C8.36 10.66 9.84 15.23 8.08 18.22M15.92 5.78C14.16 8.77 15.64 13.34 18.83 14.72"
      />
    </AnimatedIcon>
  );
}
