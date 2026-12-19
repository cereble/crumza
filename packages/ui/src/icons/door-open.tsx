import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Door open. */
export function DoorOpenIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="door-open">
      <path d="M9.9 4.65H17.35C20.15 4.65 21.06 5.56 21.06 8.36V17.07C21.06 19.01 20.51 19.55 18.58 19.55H9.9" />
      <path
        data-part="arrow"
        opacity="0"
        d="M13.95 12H17.32M15.22 9.24 16.59 10.61C17.67 11.69 17.67 12.31 16.59 13.39L15.22 14.76"
      />
      <path
        data-part="panel"
        data-fill="surface"
        d="M5.27 7.66C5.27 5.46 5.82 4.6 7.74 3.96L10.23 3.13C12.51 2.37 13.66 3.22 13.66 5.68V18.32C13.66 20.78 12.51 21.63 10.23 20.87L7.74 20.04C5.82 19.4 5.27 18.54 5.27 16.34Z"
      />
      <path data-part="handle" data-fill="cutout" d="M10.84 12 8.55 12.41" />
    </AnimatedIcon>
  );
}
