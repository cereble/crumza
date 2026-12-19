import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Eject. */
export function EjectIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="eject">
      <path data-part="base" data-fill="ink" d="M4.68 19.7H19.32" />
      <path
        data-part="lift"
        data-fill="solid"
        d="M10.28 5.92C11.23 4.71 12.77 4.71 13.72 5.92L18.92 12.48C19.93 13.76 19.44 15.39 17.72 15.39H6.28C4.56 15.39 4.07 13.76 5.08 12.48Z"
      />
    </AnimatedIcon>
  );
}
