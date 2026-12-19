import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Bed. */
export function BedIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="bed">
      <path
        data-part="pillow"
        data-fill="solid"
        d="M5.91 13.59C5.91 12.12 6.49 11.68 8.08 11.68H8.86C10.45 11.68 11.03 12.12 11.03 13.59S10.45 15.5 8.86 15.5H8.08C6.49 15.5 5.91 15.06 5.91 13.59Z"
      />
      <path
        data-part="duvet"
        data-fill="solid"
        d="M14.07 15.5V10.87C14.07 9.27 14.65 8.79 16.38 8.79C20.2 8.79 21.33 10.17 21.33 14.04V15.5"
      />
      <path data-fill="ink" d="M2.67 4.88V20M2.67 16.07H21.21V20" />
    </AnimatedIcon>
  );
}
