import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Battery charging. */
export function BatteryChargingIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="battery-charging">
      <path
        data-fill="solid"
        d="M5.96 6.45H14.4C17.22 6.45 18.2 7.43 18.2 10.25V13.75C18.2 16.57 17.22 17.55 14.4 17.55H5.96C3.14 17.55 2.16 16.57 2.16 13.75V10.25C2.16 7.43 3.14 6.45 5.96 6.45Z"
      />
      <path d="M21.54 10.31V13.69" />
      <path data-part="bolt" data-fill="cutout" d="M10.94 9.46L8.38 12.16L11.98 11.84L9.42 14.54" />
      <path data-part="first" data-fill="cutout" opacity="0" d="M5.3 10.31V13.69" />
      <path data-part="second" data-fill="cutout" opacity="0" d="M8.44 10.31V13.69" />
    </AnimatedIcon>
  );
}
