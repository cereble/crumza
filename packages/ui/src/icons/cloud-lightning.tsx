import type { ReactElement } from 'react';
import { AnimatedIcon, type IconProps } from './icon.tsx';

/** Cloud lightning. */
export function CloudLightningIcon(props: IconProps): ReactElement {
  return (
    <AnimatedIcon {...props} icon="cloud-lightning">
      <path
        data-part="cloud"
        data-fill="solid"
        d="M7.08 10.72C4.46 10.72 3.12 9.84 3.12 8.12C3.12 6.34 4.33 5.35 6.43 5.35Q6.93 5.36 7.2 5C8.11 3.74 9.62 3.09 11.76 3.09C14.04 3.09 15.71 4 16.47 5.46Q16.69 5.89 17.17 5.85C19.48 5.64 20.88 6.57 20.88 8.2C20.88 10.02 19.32 10.72 16.87 10.72Z"
      />
      <path
        data-part="bolt"
        data-fill="ink"
        d="M13.22 14.34L9.87 17.11Q9.34 17.56 10.05 17.56H14.01Q14.69 17.56 14.17 18.01L10.88 20.78"
      />
    </AnimatedIcon>
  );
}
