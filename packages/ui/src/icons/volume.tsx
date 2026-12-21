import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Volume. */
export function VolumeIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="volume">
      <path
        data-part="driver"
        data-fill="solid"
        d="M2.99 12C2.99 9.4 3.59 8.64 5.64 8.55 7.08 8.48 7.66 7.39 9.43 5.89 10.28 5.17 11.57 5.79 11.57 6.88V17.12C11.57 18.21 10.28 18.83 9.43 18.11 7.66 16.61 7.08 15.52 5.64 15.45 3.59 15.36 2.99 14.6 2.99 12Z"
      />
      <path data-part="pulse" data-fill="ink" d="M15.79 9.57C16.65 10.97 16.65 13.03 15.79 14.43" />
      <path data-part="resonance" data-fill="ink" d="M19.49 6.88C21.67 9.76 21.67 14.24 19.49 17.12" />
    </AnimatedIcon>
  );
}
