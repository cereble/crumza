import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Shadow. */
export function ShadowIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="shadow">
      <path
        data-part="shade"
        fill="currentColor"
        stroke="none"
        opacity=".72"
        d="M20.59 8.58C21.48 8.58 21.93 9.69 21.93 12.8C21.93 19.66 19.66 21.93 12.8 21.93C9.69 21.93 8.58 21.48 8.58 20.59C8.58 19.61 9.32 19.28 11.98 19.28C17.62 19.28 19.28 17.62 19.28 11.98C19.28 9.32 19.61 8.58 20.59 8.58Z"
      />
      <path
        data-part="shape"
        data-fill="solid"
        d="M9.46 3.18C14.52 3.18 15.74 4.4 15.74 9.46S14.52 15.74 9.46 15.74S3.18 14.52 3.18 9.46S4.4 3.18 9.46 3.18Z"
      />
    </AnimatedIcon>
  );
}
